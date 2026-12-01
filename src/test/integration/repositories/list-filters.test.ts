import { afterEach, describe, expect, it, vi } from "vitest";
import { drizzleDB } from "@/infrastructure/repositories/drizzle/drizzle";
import { ProductRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/product/product-gateway.imp";
import { InvoiceRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/invoice/invoice-gateway.imp";
import { OrderRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/order/order-gateway.imp";
import { PaymentRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/cashier/payment-gateway.imp";
import { CashierSessionRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/cashier/cashier-session-gateway.imp";
import { PartnerRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/partner/partner-gateway.imp";

vi.hoisted(() => vi.stubEnv("DATABASE_URL", "postgresql://test:test@localhost:5432/test"));

describe("list filters SQL", () => {
  afterEach(() => vi.restoreAllMocks());

  it("builds scoped, filtered and paginated SQL for all six repositories", async () => {
    const query = vi.spyOn(drizzleDB.$client, "query").mockResolvedValue({ rows: [] } as never);
    const pagination = { page: 3, size: 5 };
    const cases = [
      () => ProductRepositoryDrizzle.create(drizzleDB).list("company-id", { ...pagination, search: "coffee", isEnable: false }),
      () => InvoiceRepositoryDrizzle.create(drizzleDB).list("branch-id", { ...pagination, search: "123", partnerForeignId: "partner-id" }),
      () => OrderRepositoryDrizzle.create(drizzleDB).list("branch-id", { ...pagination, search: "client", sellerForeignId: "seller-id" }),
      () => PaymentRepositoryDrizzle.create(drizzleDB).list("branch-id", { ...pagination, dateFrom: "2026-01-01", dateTo: "2026-12-31", isPaid: "paid" }),
      () => CashierSessionRepositoryDrizzle.create(drizzleDB).list("branch-id", { ...pagination, search: "qa", isOpen: false, dateFrom: "2026-01-01T00:00:00.000Z" }),
      () => PartnerRepositoryDrizzle.create(drizzleDB).list({ ...pagination, search: "Acme", partnerTypeForeignId: "type-id" }),
    ];
    for (const execute of cases) {
      query.mockClear();
      expect(await execute()).toEqual([]);
      const [config, params] = query.mock.calls[0] as unknown as [{ text: string }, unknown[]];
      expect(config.text).toMatch(/limit \$\d+ offset \$\d+/i);
      expect(config.text).toContain('order by');
      expect(params).toContain(5);
      expect(params).toContain(10);
    }
  });
});

describe("last product code SQL", () => {
  afterEach(() => vi.restoreAllMocks());

  it("aggregates codes numerically, guards nonnumeric codes and scopes by company", async () => {
    const query = vi.spyOn(drizzleDB.$client, "query")
      .mockResolvedValue({ rows: [["10"]] } as never);
    const repository = ProductRepositoryDrizzle.create(drizzleDB);

    expect(await repository.findLastProductCode("company-id")).toBe("10");
    const [config, params] = query.mock.calls[0] as unknown as [{ text: string }, unknown[]];
    expect(config.text).toContain("max(case");
    expect(config.text).toContain("~ '^[0-9]+$'");
    expect(config.text).toContain('"code"::numeric');
    expect(config.text).toContain('where "products"."companyForeignId" = $1');
    expect(params).toEqual(["company-id"]);
  });

  it("returns an empty string when there are no numeric product codes", async () => {
    vi.spyOn(drizzleDB.$client, "query").mockResolvedValue({ rows: [[null]] } as never);
    expect(await ProductRepositoryDrizzle.create(drizzleDB).findLastProductCode("company-id")).toBe("");
  });
});
