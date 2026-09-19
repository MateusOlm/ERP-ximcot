import { describe, expect, it } from "vitest";
import { CreateInvoiceUsecase as CreateSeedUsecase } from "@/usecases/invoice-usecases/create-invoice.usecase";
import { UpdateInvoiceUsecase as UpdateUsecase } from "@/usecases/invoice-usecases/update-invoice.usecase";
import { InMemoryInvoiceDb } from "./in-memory-invoice-db";

describe("update invoice usecase test", () => {
  it("should update an existing invoice", async () => {
    const database = InMemoryInvoiceDb.create();
    await CreateSeedUsecase.create(database).execute({ invoiceNumber: "NF-100", freight_type: "CIF", cfopForeignId: "cfop-1", transporteForeignId: "carrier-1", manufactorForeignId: "manufactor-1" });

    const output = await UpdateUsecase.create(database).execute({ id: database.items[0].id, invoiceNumber: "NF-101", freight_type: "FOB", cfopForeignId: "cfop-1", transporteForeignId: "carrier-1", manufactorForeignId: "manufactor-1" });

    expect(output).toMatchObject({ invoiceNumber: "NF-101", freight_type: "FOB" });
  });
});
