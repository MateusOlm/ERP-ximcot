import { describe, expect, it } from "vitest";
import { CreateInvoiceUsecase as CreateSeedUsecase } from "@/usecases/invoice-usecases/create-invoice.usecase";
import { FindInvoiceByIdUsecase as FindUsecase } from "@/usecases/invoice-usecases/find-invoice-by-id";
import { InMemoryInvoiceDb } from "./in-memory-invoice-db";

describe("find invoice usecase test", () => {
  it("should find a invoice", async () => {
    const database = InMemoryInvoiceDb.create();
    await CreateSeedUsecase.create(database).execute({ invoiceNumber: "NF-100", freight_type: "CIF", cfopForeignId: "cfop-1", transporteForeignId: "carrier-1", manufactorForeignId: "manufactor-1" });

    const output = await FindUsecase.create(database).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ invoiceNumber: "NF-100", freight_type: "CIF" });
  });
});
