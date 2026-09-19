import { describe, expect, it } from "vitest";
import { CreateInvoiceItemUsecase as CreateSeedUsecase } from "@/usecases/invoice-item-usecases/create-invoice-item.usecase";
import { FindInvoiceItemByIdUsecase as FindUsecase } from "@/usecases/invoice-item-usecases/find-invoice-item-by-id.usecase";
import { InMemoryInvoiceItemDb } from "./in-memory-invoice-item-db";

describe("find invoice-item usecase test", () => {
  it("should find a invoice-item", async () => {
    const database = InMemoryInvoiceItemDb.create();
    await CreateSeedUsecase.create(database).execute({ invoiceForeignId: "invoice-1", productForeignId: "product-1", unitPrice: 50, aliquotaIcms: 18, aliquotaIpi: 5 });

    const output = await FindUsecase.create(database).execute({ invoiceForeignId: database.items[0].invoiceForeignId, productForeignId: database.items[0].productForeignId });

    expect(output).toMatchObject({ productForeignId: "product-1", quantity: 0, unitPrice: 50 });
  });
});
