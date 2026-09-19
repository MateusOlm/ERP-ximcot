import { describe, expect, it } from "vitest";
import { CreateInvoiceUsecase as CreateSeedUsecase } from "@/usecases/invoice-usecases/create-invoice.usecase";
import { ListInvoiceUsecase as ListUsecase } from "@/usecases/invoice-usecases/list-invoice.usecase";
import { InMemoryInvoiceDb } from "./in-memory-invoice-db";

describe("list invoice usecase test", () => {
  it("should return a invoice list", async () => {
    const database = InMemoryInvoiceDb.create();
    await CreateSeedUsecase.create(database).execute({ invoiceNumber: "NF-100", freight_type: "CIF", cfopForeignId: "cfop-1", transporteForeignId: "carrier-1", manufactorForeignId: "manufactor-1" });

    const output = await ListUsecase.create(database).execute();

    expect(output.invoices).toHaveLength(1);
    expect(output.invoices[0]).toMatchObject({ invoiceNumber: "NF-100", freight_type: "CIF" });
  });
});
