import { PaymentRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/cashier/payment-gateway.imp";
import { CashierSessionRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/cashier/cashier-session-gateway.imp";
import { PartnerRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/partner/partner-gateway.imp";
import { PaymentItemRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/cashier/payment-item-gateway.imp";
import { OrderItemRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/order/order-item-gateway.imp";
import { InvoiceItemRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/invoice/invoice-item-gateway.imp";
import { InvoiceRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/invoice/invoice-gateway.imp";
import { OrderRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/order/order-gateway.imp";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { FastifyInstance } from "fastify";
import { makeApi } from "@/main/factory/api.factory";
import { User } from "@/domain/entities/access-module/user/user";
import { UserRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/access/user-gateway.imp";
import { BranchRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/company/branch-gateway.imp";
import { ProductRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/product/product-gateway.imp";
import { BcryptEncryptPassword } from "@/infrastructure/security/bcrypt/bcrypt-encrypt-pass-imp";
import { CreateOrderItemUsecase } from "@/usecases/order-item-usescases/create-order-item.usecase";
import { PermissionRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/access/permission-gateway.imp";
import { UserSessionInfoUsecase } from "@/usecases/auth-usecases/user-session-info.usecase";
import { BranchTokenUsecase } from "@/usecases/auth-usecases/branch-token.usecase";

vi.hoisted(() => {
  vi.stubEnv("DATABASE_URL", "postgresql://test:test@localhost:5432/test");
});

describe("API composition", () => {
  let app: FastifyInstance;

  beforeEach(async () => {
    vi.stubEnv("API_KEY", "factory-test-secret");
    vi.spyOn(
      PermissionRepositoryDrizzle.prototype,
      "canAccessModule",
    ).mockResolvedValue(true);
    const api = makeApi();
    app = (api as unknown as { app: FastifyInstance }).app;
    await app.ready();
  });

  afterEach(async () => {
    await app.close();
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it("registers every endpoint and exposes its Swagger documentation", async () => {
    const response = await app.inject({ method: "GET", url: "/docs/json" });
    expect(response.statusCode).toBe(200);
    const operations = Object.values(response.json().paths).flatMap((path) =>
      Object.keys(path as object).filter((method) => ["get", "post", "put", "delete"].includes(method)),
    );
    expect(operations).toHaveLength(127);
    expect(response.json().paths["/prompt"].post).toBeDefined();
    expect(response.json().paths["/logout"].post).toBeDefined();
  });

  it("returns the last product code for the authenticated company", async () => {
    const lookup = vi.spyOn(ProductRepositoryDrizzle.prototype, "findLastProductCode")
      .mockResolvedValue("10");
    const cookies = { token: app.jwt.sign({ username: "qa-user" }) };
    const headers = { company: app.jwt.sign({ id: "branch-id", company: "company-id" }) };

    expect((await app.inject({ method: "GET", url: "/products/last-code" })).statusCode).toBe(401);
    expect((await app.inject({ method: "GET", url: "/products/last-code", cookies })).statusCode).toBe(401);
    expect(lookup).not.toHaveBeenCalled();

    const response = await app.inject({
      method: "GET", url: "/products/last-code?companyForeignId=other-company", cookies, headers,
    });
    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ lastProductCode: "10" });
    expect(lookup).toHaveBeenCalledExactlyOnceWith("company-id");
    expect(PermissionRepositoryDrizzle.prototype.canAccessModule)
      .toHaveBeenCalledWith("qa-user", "PRODUCT", "GET");

    lookup.mockResolvedValue("");
    expect((await app.inject({ method: "GET", url: "/products/last-code", cookies, headers })).statusCode).toBe(404);

    vi.mocked(PermissionRepositoryDrizzle.prototype.canAccessModule).mockResolvedValue(false);
    expect((await app.inject({ method: "GET", url: "/products/last-code", cookies, headers })).statusCode).toBe(403);
  });

  describe.each([
    { path: "/invoice-items/item-1", spyDelete: () => vi.spyOn(InvoiceItemRepositoryDrizzle.prototype, "deleteInvoiceItem") },
    { path: "/order-items/item-1", spyDelete: () => vi.spyOn(OrderItemRepositoryDrizzle.prototype, "deleteOrderItem") },
    { path: "/payment-items/item-1", spyDelete: () => vi.spyOn(PaymentItemRepositoryDrizzle.prototype, "deletePayment") },
  ])("DELETE $path", ({ path, spyDelete }) => {
    it("requires authentication and deletes without a request body", async () => {
      const deletion = spyDelete().mockResolvedValue(true);
      expect((await app.inject({ method: "DELETE", url: path })).statusCode).toBe(401);
      expect(deletion).not.toHaveBeenCalled();

      const response = await app.inject({
        method: "DELETE", url: path,
        cookies: { token: app.jwt.sign({ username: "qa-user" }) },
        headers: { company: app.jwt.sign({ id: "branch-id", company: "company-id" }) },
      });
      expect(response.statusCode).toBe(204);
      expect(response.body).toBe("");
      expect(deletion).toHaveBeenCalledExactlyOnceWith("item-1");
      expect(PermissionRepositoryDrizzle.prototype.canAccessModule)
        .toHaveBeenCalledWith("qa-user", expect.any(String), "DELETE");
    });

    it("returns 404 when the gateway cannot find the item", async () => {
      spyDelete().mockResolvedValue(false);
      const response = await app.inject({
        method: "DELETE", url: path,
        cookies: { token: app.jwt.sign({ username: "qa-user" }) },
        headers: { company: app.jwt.sign({ id: "branch-id", company: "company-id" }) },
      });
      expect(response.statusCode).toBe(404);
    });

    it("returns 403 and does not delete when permission is denied", async () => {
      vi.mocked(PermissionRepositoryDrizzle.prototype.canAccessModule).mockResolvedValue(false);
      const deletion = spyDelete();
      const response = await app.inject({
        method: "DELETE", url: path,
        cookies: { token: app.jwt.sign({ username: "qa-user" }) },
        headers: { company: app.jwt.sign({ id: "branch-id", company: "company-id" }) },
      });
      expect(response.statusCode).toBe(403);
      expect(deletion).not.toHaveBeenCalled();
    });
  });

  it("uses the authenticated branch for invoice and uninvoiced order lists", async () => {
    const invoices = vi.spyOn(InvoiceRepositoryDrizzle.prototype, "list").mockResolvedValue([]);
    const history = vi.spyOn(InvoiceRepositoryDrizzle.prototype, "listInvoiceByProduct").mockResolvedValue([]);
    const orders = vi.spyOn(OrderRepositoryDrizzle.prototype, "listOrderWithoutInvoice").mockResolvedValue([]);
    const cookies = { token: app.jwt.sign({ username: "qa-user" }) };
    const headers = { company: app.jwt.sign({ id: "branch-id", company: "company-id" }) };
    for (const url of ["/invoices", "/invoices/product/product-1", "/orders/without-invoice"]) {
      expect((await app.inject({ method: "GET", url, cookies })).statusCode).toBe(401);
      const response = await app.inject({ method: "GET", url, cookies, headers });
      expect(response.statusCode).toBe(200);
      expect(response.json()).toEqual(url.startsWith("/invoices") ? { invoices: [] } : { orders: [] });
    }
    expect(invoices).toHaveBeenCalledWith("branch-id", {});
    expect(history).toHaveBeenCalledWith("product-1", "branch-id");
    expect(orders).toHaveBeenCalledWith("branch-id");
  });

  it("passes list filters through the six use cases and keeps session scope", async () => {
    const cases = [
      { url: "/invoices?search=123&invoiceNumber=123&page=2&size=5", spy: vi.spyOn(InvoiceRepositoryDrizzle.prototype, "list").mockResolvedValue([]), args: ["branch-id", { search: "123", invoiceNumber: 123, page: 2, size: 5 }] },
      { url: "/orders?search=client&sellerForeignId=seller-1&limit=10", spy: vi.spyOn(OrderRepositoryDrizzle.prototype, "list").mockResolvedValue([]), args: ["branch-id", { search: "client", sellerForeignId: "seller-1", limit: 10 }] },
      { url: "/products?search=coffee&isEnable=false&companyForeignId=other", spy: vi.spyOn(ProductRepositoryDrizzle.prototype, "list").mockResolvedValue([]), args: ["company-id", { search: "coffee", isEnable: false }] },
      { url: "/payments?dateFrom=2026-01-01&dateTo=2026-12-31&isPaid=paid", spy: vi.spyOn(PaymentRepositoryDrizzle.prototype, "list").mockResolvedValue([]), args: ["branch-id", { dateFrom: "2026-01-01", dateTo: "2026-12-31", isPaid: "paid" }] },
      { url: "/cashier-sessions?isOpen=true&search=qa-user&branchForeignId=other", spy: vi.spyOn(CashierSessionRepositoryDrizzle.prototype, "list").mockResolvedValue([]), args: ["branch-id", { isOpen: true, search: "qa-user" }] },
      { url: "/partners?name=Acme&isEnable=true", spy: vi.spyOn(PartnerRepositoryDrizzle.prototype, "list").mockResolvedValue([]), args: [{ name: "Acme", isEnable: true }] },
    ];
    const cookies = { token: app.jwt.sign({ username: "qa-user" }) };
    const headers = { company: app.jwt.sign({ id: "branch-id", company: "company-id" }) };
    for (const entry of cases) {
      const response = await app.inject({ method: "GET", url: entry.url, cookies, headers });
      expect(response.statusCode, response.body).toBe(200);
      expect(entry.spy).toHaveBeenCalledWith(...entry.args);
    }
    for (const query of ["page=0", "size=101", "size=5&limit=10", "page=1.5"]) {
      expect((await app.inject({ method: "GET", url: `/products?${query}`, cookies, headers })).statusCode).toBe(400);
    }
    expect((await app.inject({ method: "GET", url: "/payments?dateFrom=2026-12-31&dateTo=2026-01-01", cookies, headers })).statusCode).toBe(400);
  });

  it("returns session info for the user from the authenticated token", async () => {
    const sessionInfo = {
      username: "qa-user",
      permissions: [
        {
          isEnable: true,
          module: { id: "module-id", applicationModule: "access" },
          permissionMethod: { id: "method-id", method: "read" },
        },
      ],
      employments: [
        {
          isEnable: true,
          branch: { id: "branch-id", name: "Main branch" },
        },
      ],
    };
    const execute = vi
      .spyOn(UserSessionInfoUsecase.prototype, "execute")
      .mockResolvedValue(sessionInfo);

    const unauthenticated = await app.inject({ method: "GET", url: "/me" });
    expect(unauthenticated.statusCode).toBe(401);
    expect(execute).not.toHaveBeenCalled();

    const response = await app.inject({
      method: "GET",
      url: "/me",
      cookies: { token: app.jwt.sign({ username: "qa-user" }) },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual(sessionInfo);
    expect(execute).toHaveBeenCalledWith({ username: "qa-user" });
  });

  it("allows login without tokens and verifies the original password with bcrypt", async () => {
    const password = await BcryptEncryptPassword.create().encrypt("secret");
    const user = User.create(
      undefined,
      "qa-user",
      "12345678900",
      "qa@ximcot.test",
      "81999999999",
      password,
      [],
      [],
    );
    vi.spyOn(
      UserRepositoryDrizzle.prototype,
      "findCredentialsByUsername",
    ).mockResolvedValue(user);
    const hydratedLookup = vi.spyOn(
      UserRepositoryDrizzle.prototype,
      "findByUsername",
    );

    const response = await app.inject({
      method: "POST",
      url: "/sign-in",
      payload: { username: "qa-user", password: "secret" },
    });
    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ username: "qa-user" });
    expect(response.cookies[0]).toMatchObject({
      name: "token",
      httpOnly: true,
    });
    expect(hydratedLookup).not.toHaveBeenCalled();

    const invalid = await app.inject({
      method: "POST",
      url: "/sign-in",
      payload: { username: "qa-user", password: "wrong" },
    });
    expect(invalid.statusCode).toBe(401);
  });

  it("allows branch selection with a user token and requires a branch for products", async () => {
    const listBranches = vi
      .spyOn(BranchRepositoryDrizzle.prototype, "list")
      .mockResolvedValue([]);
    const listProducts = vi
      .spyOn(ProductRepositoryDrizzle.prototype, "list")
      .mockResolvedValue([]);
    const cookies = { token: app.jwt.sign({ username: "qa-user" }) };

    expect(
      (await app.inject({ method: "GET", url: "/branches" })).statusCode,
    ).toBe(401);
    const branches = await app.inject({
      method: "GET",
      url: "/branches",
      cookies,
    });
    expect(branches.statusCode).toBe(200);
    expect(listBranches).toHaveBeenCalledOnce();

    expect(
      (await app.inject({ method: "GET", url: "/products", cookies }))
        .statusCode,
    ).toBe(401);
    expect(listProducts).not.toHaveBeenCalled();
    const products = await app.inject({
      method: "GET",
      url: "/products",
      cookies,
      headers: {
        company: app.jwt.sign({ id: "branch-id", company: "company-id" }),
      },
    });
    expect(products.statusCode).toBe(200);
    expect(listProducts).toHaveBeenCalledWith("company-id", {});
  });

  it("issues a branch token only through the branch token use case", async () => {
    const execute = vi.spyOn(BranchTokenUsecase.prototype, "execute").mockResolvedValue({
      id: "branch-id",
      name: "Matriz",
      branchOrder: "1",
      companyForeignId: "company-id",
      companyName: "Ximcot",
    });

    const response = await app.inject({
      method: "POST",
      url: "/branch-token",
      cookies: { token: app.jwt.sign({ username: "qa-user" }) },
      payload: { id: "branch-id" },
    });

    expect(response.statusCode).toBe(200);
    expect(execute).toHaveBeenCalledWith({
      id: "branch-id",
      username: "qa-user",
    });
    expect(app.jwt.verify(response.json().token)).toMatchObject({
      id: "branch-id",
      name: "Matriz",
      company: "company-id",
      companyName: "Ximcot",
    });
  });

  it("uses the branch token when creating an order item", async () => {
    const execute = vi
      .spyOn(CreateOrderItemUsecase.prototype, "execute")
      .mockResolvedValue({ id: "order-item-id" } as never);
    const payload = {
      orderForeignId: "order-id",
      sellingPrice: 100,
      discount: 10,
      quantity: 2,
      productCode: "product-code",
    };

    const response = await app.inject({
      method: "POST",
      url: "/order-items",
      cookies: { token: app.jwt.sign({ username: "qa-user" }) },
      headers: {
        company: app.jwt.sign({ id: "branch-id", company: "company-id" }),
      },
      payload,
    });

    expect(response.statusCode).toBe(201);
    expect(execute).toHaveBeenCalledWith(
      expect.objectContaining({ ...payload, branchForeignId: "branch-id" }),
      "qa-user",
    );
  });
});
