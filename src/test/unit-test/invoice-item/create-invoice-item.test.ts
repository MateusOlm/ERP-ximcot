import { describe, expect, it } from "vitest";
import { CreateInvoiceItemUsecase } from "@/usecases/invoice-item-usecases/create-invoice-item.usecase";
import { InMemoryInvoiceItemDb } from "./in-memory-invoice-item-db";

describe("create invoice-item usecase test", () => {
  it("should create a new invoice-item", async () => {
    const database = InMemoryInvoiceItemDb.create();
    const output = await CreateInvoiceItemUsecase.create(database).execute({ invoiceForeignId: "invoice-1", productForeignId: "product-1", unitPrice: 50, aliquotaIcms: 18, aliquotaIpi: 5 });

    expect(output).toMatchObject({ productForeignId: "product-1", quantity: 0, unitPrice: 50 });
    expect(database.items).toHaveLength(1);
  });

  it("should reject a negative unit price", async () => {
    const database = InMemoryInvoiceItemDb.create();

    await expect(
      CreateInvoiceItemUsecase.create(database).execute({
        invoiceForeignId: "invoice-1",
        productForeignId: "product-1",
        unitPrice: -1,
        aliquotaIcms: 18,
        aliquotaIpi: 5,
      }),
    ).rejects.toThrow();
  });
});
