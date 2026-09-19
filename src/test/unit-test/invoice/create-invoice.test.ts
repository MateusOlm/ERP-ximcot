import { describe, expect, it } from "vitest";
import { CreateInvoiceUsecase } from "@/usecases/invoice-usecases/create-invoice.usecase";
import { InMemoryInvoiceDb } from "./in-memory-invoice-db";

describe("create invoice usecase test", () => {
  it("should create a new invoice", async () => {
    const database = InMemoryInvoiceDb.create();
    const output = await CreateInvoiceUsecase.create(database).execute({ invoiceNumber: "NF-100", freight_type: "CIF", cfopForeignId: "cfop-1", transporteForeignId: "carrier-1", manufactorForeignId: "manufactor-1" });

    expect(output).toMatchObject({ invoiceNumber: "NF-100", freight_type: "CIF" });
    expect(database.items).toHaveLength(1);
  });
});
