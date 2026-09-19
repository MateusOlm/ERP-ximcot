import { describe, expect, it } from "vitest";
import { CreateInvoiceItemUsecase as CreateSeedUsecase } from "@/usecases/invoice-item-usecases/create-invoice-item.usecase";
import { ListInvoiceItemUsecase as ListUsecase } from "@/usecases/invoice-item-usecases/list-invoice-item.usecase";
import { InMemoryInvoiceItemDb } from "./in-memory-invoice-item-db";

describe("list invoice-item usecase test", () => {
  it("should return a invoice-item list", async () => {
    const database = InMemoryInvoiceItemDb.create();
    await CreateSeedUsecase.create(database).execute({ invoiceForeignId: "invoice-1", productForeignId: "product-1", unitPrice: 50, aliquotaIcms: 18, aliquotaIpi: 5 });

    const output = await ListUsecase.create(database).execute({ invoiceForeignId: "invoice-1" });

    expect(output.invoiceItems).toHaveLength(1);
    expect(output.invoiceItems[0]).toMatchObject({ productForeignId: "product-1", quantity: 0, unitPrice: 50 });
  });
});
