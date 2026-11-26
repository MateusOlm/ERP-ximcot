import { DeleteInvoiceItemUsecase } from "@/usecases/invoice-item-usecases/delete-invoice-item.usecase";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { InvoiceItem } from "@/domain/entities/invoice-module/invoice-item/invoice-item";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { CreateInvoiceItemUsecase } from "@/usecases/invoice-item-usecases/create-invoice-item.usecase";
import { FindInvoiceItemByIdUsecase } from "@/usecases/invoice-item-usecases/find-invoice-item-by-id.usecase";
import { ListInvoiceItemUsecase } from "@/usecases/invoice-item-usecases/list-invoice-item.usecase";
import { UpdateInvoiceItemUsecase } from "@/usecases/invoice-item-usecases/update-invoice-item.usecase";
import { InMemoryInvoiceItemDb } from "./in-memory-invoice-item-db";

describe("invoice item use cases", () => {
  const deposit = { id: "deposit-1", name: "Main" } as any;
  const product = {
    id: "product-1",
    code: "P001",
    description: "Product",
    manufactorCode: "M001",
    brand: null,
    observation: null,
    ncm: "12345678",
    isEnable: true,
    manufactor: {
      id: "manufactor-1",
      name: "ACME",
      document: "123",
      email: null,
      telephone: null,
    },
    tax: {
      id: "tax-1",
      aliquotaIcms: 18,
      aliquotaIpi: 5,
      productOrigin: "national",
      taxConfiguration: "standard",
    },
    productType: { id: "type-1", type: "finished", isSalable: true },
  } as any;
  const productGateway = { findById: async () => product } as any;
  const depositGateway = { findById: async () => deposit } as any;
  const invoiceGateway = { findById: async () => ({ id: "invoice-1" }) } as any;
  const input = {
    invoiceForeignId: "invoice-1",
    quantity: 2,
    unitPrice: 100,
    icms: 18,
    ipi: 5,
    depositForeignId: deposit.id,
    productForeignId: product.id,
  };
  let database: InMemoryInvoiceItemDb;

  beforeEach(() => {
    database = InMemoryInvoiceItemDb.create();
  });

  it("creates an item with its deposit and product", async () => {
    const output = await CreateInvoiceItemUsecase.create(
      database,
      productGateway,
      depositGateway,
      invoiceGateway,
      allowAllPermissionGateway,
    ).execute(input);

    expect(output).toMatchObject({
      invoiceForeignId: "invoice-1",
      quantity: 2,
      deposit: { id: deposit.id },
      product: { id: product.id },
    });
    expect(database.items).toHaveLength(1);
  });

  it("rejects creation for an unknown invoice", async () => {
    await expect(
      CreateInvoiceItemUsecase.create(
        database,
        productGateway,
        depositGateway,
        { findById: async () => undefined } as any,
        allowAllPermissionGateway,
      ).execute(input),
    ).rejects.toBeInstanceOf(ResourceNotFoundError);
  });

  it("finds and lists invoice items", async () => {
    const item = InvoiceItem.create(
      "item-1",
      "invoice-1",
      2,
      100,
      18,
      5,
      deposit,
      product,
    );
    database = InMemoryInvoiceItemDb.create([item]);

    await expect(
      FindInvoiceItemByIdUsecase.create(
        database,
        allowAllPermissionGateway,
      ).execute({ id: item.id }),
    ).resolves.toMatchObject({ id: item.id, product: { code: "P001" } });

    const listed = await ListInvoiceItemUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute();
    expect(listed.invoiceItems).toHaveLength(1);
  });

  it("updates an existing invoice item", async () => {
    const item = InvoiceItem.create(
      "item-1",
      "invoice-1",
      2,
      100,
      18,
      5,
      deposit,
      product,
    );
    database = InMemoryInvoiceItemDb.create([item]);

    const output = await UpdateInvoiceItemUsecase.create(
      database,
      productGateway,
      depositGateway,
      invoiceGateway,
      allowAllPermissionGateway,
    ).execute({ ...input, id: item.id, quantity: 3, unitPrice: 110 });

    expect(output).toMatchObject({ id: item.id, quantity: 3, unitPrice: 110 });
    expect(database.items[0].quantity).toBe(3);
  });

  it("deletes only the requested item and reports a repeated deletion as missing", async () => {
    const item = InvoiceItem.create("item-1", "invoice-1", 2, 100, 18, 5, deposit, product);
    const otherItem = InvoiceItem.create("item-2", "invoice-1", 2, 100, 18, 5, deposit, product);
    database = InMemoryInvoiceItemDb.create([item, otherItem]);
    const usecase = DeleteInvoiceItemUsecase.create(database, allowAllPermissionGateway);

    await expect(usecase.execute({ id: item.id }, "qa-user")).resolves.toBeUndefined();
    expect(await database.findById(item.id)).toBeUndefined();
    expect(database.items).toEqual([otherItem]);
    await expect(usecase.execute({ id: item.id }, "qa-user"))
      .rejects.toBeInstanceOf(ResourceNotFoundError);
  });

  it("rejects deletion of an unknown item", async () => {
    await expect(DeleteInvoiceItemUsecase.create(database, allowAllPermissionGateway)
      .execute({ id: "missing" })).rejects.toBeInstanceOf(ResourceNotFoundError);
  });

  it("checks DELETE permission before calling the gateway", async () => {
    const canAccessModule = vi.fn().mockResolvedValue(false);
    const permissionGateway = { ...allowAllPermissionGateway, canAccessModule };
    const deletion = vi.spyOn(database, "deleteInvoiceItem");

    await expect(DeleteInvoiceItemUsecase.create(database, permissionGateway)
      .execute({ id: "item-1" }, "qa-user")).rejects.toBeInstanceOf(PermissionDenied);
    expect(canAccessModule).toHaveBeenCalledWith("qa-user", InvoiceItem.moduleName, "DELETE");
    expect(deletion).not.toHaveBeenCalled();
  });

});
