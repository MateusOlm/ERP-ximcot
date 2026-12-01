import { beforeEach, describe, expect, it, vi } from "vitest";
import Fastify from "fastify";
import { CreateInvoiceByOrderUsecase } from "@/usecases/invoice-usecases/create-invoice-by-order.usecase";
import { CreateInvoiceByOrderRoute } from "@/infrastructure/api/fastify/routes/invoice-module/invoices/create-invoice-by-order.route";
import { CloseCashierSessionError } from "@/domain/errors/global-errors/close-cashier-session-error";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";

describe("create invoice by order", () => {
  const input = { freight_type: "CIF", transporterForeignId: "carrier", orderForeignId: "order", branchForeignId: "branch", username: "maria" };
  let gateways: any;
  let usecase: CreateInvoiceByOrderUsecase;
  beforeEach(() => {
    gateways = {
      invoice: { save: vi.fn(), findLastOrderNumberByBranch: vi.fn().mockResolvedValue(8) },
      invoiceItem: { save: vi.fn() },
      partner: { findById: vi.fn().mockResolvedValue({ id: "carrier", partnerItems: [{ isEnable: true, partnerType: { name: "TRANSPORTER" } }] }) },
      branch: { findById: vi.fn().mockResolvedValue({ id: "branch", name: "Main" }) },
      order: { findById: vi.fn().mockResolvedValue({ id: "order", orderNumber: 3, invoiceForeignId: null, operation: { id: "sale", isInput: false, name: "Sale" }, client: { id: "client", partnerItems: [{ isEnable: true, partnerType: { name: "CLIENT" } }] }, seller: { id: "seller" }, deposit: { id: "deposit", name: "Main deposit" }, orderItems: [] }) },
      cashier: { findLastCashierByUsername: vi.fn().mockResolvedValue({ closeInstant: null }) },
      permission: { canAccessModule: vi.fn().mockResolvedValue(true) },
    };
    usecase = CreateInvoiceByOrderUsecase.create(gateways.invoice, gateways.invoiceItem, gateways.partner, gateways.branch, gateways.order, gateways.cashier, gateways.permission);
  });
  it("creates the next invoice for the branch and preserves the order", async () => {
    const output = await usecase.execute(input, "authenticated");
    expect(output).toMatchObject({ invoiceNumber: 9, order: { id: "order" }, emitter: { id: "branch" }, addressee: { id: "client" }, payment: null });
    expect(gateways.cashier.findLastCashierByUsername).toHaveBeenCalledWith("maria", "branch");
    expect(gateways.order.findById).toHaveBeenCalledWith("order", "branch");
    expect(gateways.permission.canAccessModule).toHaveBeenCalledWith("authenticated", expect.any(String), "POST");
    expect(gateways.invoice.save).toHaveBeenCalledOnce();
  });
  it.each([
    ["permission", PermissionDenied], ["missing", ResourceNotFoundError],
    ["closed", CloseCashierSessionError], ["billed", ResourceAlreadyExistError],
    ["input", IllegalOperationError], ["transporter", IllegalOperationError],
  ])("rejects %s before saving", async (scenario, error) => {
    if (scenario === "permission") gateways.permission.canAccessModule.mockResolvedValue(false);
    if (scenario === "missing") gateways.cashier.findLastCashierByUsername.mockResolvedValue(null);
    if (scenario === "closed") gateways.cashier.findLastCashierByUsername.mockResolvedValue({ closeInstant: "2026-11-22" });
    if (scenario === "billed" || scenario === "input") {
      const order = await gateways.order.findById();
      if (scenario === "billed") order.invoiceForeignId = "existing";
      else order.operation.isInput = true;
    }
    if (scenario === "transporter") gateways.partner.findById.mockResolvedValue({ partnerItems: [] });
    await expect(usecase.execute(input)).rejects.toBeInstanceOf(error);
    expect(gateways.invoice.save).not.toHaveBeenCalled();
  });
  it("uses authenticated identity and validates the HTTP payload", async () => {
    const execute = vi.fn().mockResolvedValue({ id: "invoice" });
    const route = CreateInvoiceByOrderRoute.create({ execute } as any);
    const app = Fastify();
    app.addHook("preHandler", async (request) => { (request.body as any).auth = { username: "maria", branchId: "branch" }; });
    app.route({ method: "POST", url: route.getPath(), schema: route.getDocs(), handler: route.getHandler() });
    try {
      const response = await app.inject({ method: "POST", url: "/invoices/by-order", payload: { ...input, username: "spoofed", branchForeignId: "other" } });
      expect(response.statusCode).toBe(201);
      expect(execute).toHaveBeenCalledWith(expect.objectContaining({ username: "maria", branchForeignId: "branch" }), "maria");
      execute.mockRejectedValueOnce(new CloseCashierSessionError("Closed"));
      expect((await app.inject({ method: "POST", url: route.getPath(), payload: input })).statusCode).toBe(400);
      expect((await app.inject({ method: "POST", url: route.getPath(), payload: {} })).statusCode).toBe(400);
    } finally { await app.close(); }
  });
});
