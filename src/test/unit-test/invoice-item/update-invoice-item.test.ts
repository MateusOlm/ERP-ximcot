import { describe, expect, it } from "vitest";
import { CreateInvoiceItemUsecase as CreateSeedUsecase } from "@/usecases/invoice-item-usecases/create-invoice-item.usecase";
import { UpdateInvoiceItemUsecase as UpdateUsecase } from "@/usecases/invoice-item-usecases/update-invoice-item.usecase";
import { InMemoryInvoiceItemDb } from "./in-memory-invoice-item-db";

describe("update invoice-item usecase test", () => {
  it("should update an existing invoice-item", async () => {
    const database = InMemoryInvoiceItemDb.create();
    await CreateSeedUsecase.create(database).execute({ invoiceForeignId: "invoice-1", productForeignId: "product-1", unitPrice: 50, aliquotaIcms: 18, aliquotaIpi: 5 });

    const output = await UpdateUsecase.create(database).execute({ invoiceForeignId: database.items[0].invoiceForeignId, productForeignId: database.items[0].productForeignId, quantity: 4, unitPrice: 45, aliquotaIcms: 18, aliquotaIpi: 5 });

    expect(output).toMatchObject({ quantity: 4, unitPrice: 45 });
  });
});
