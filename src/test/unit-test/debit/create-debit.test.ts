import { describe, expect, it } from "vitest";
import { CreateDebitUsecase } from "@/usecases/debit-usecases/create-debit.usecase";
import { InMemoryDebitDb } from "./in-memory-debit-db";

describe("create debit usecase test", () => {
  it("should create a new debit", async () => {
    const database = InMemoryDebitDb.create();
    const output = await CreateDebitUsecase.create(database).execute({ invoiceForeignId: "invoice-1", banckAccuontForeignId: "bank-1" });

    expect(output).toMatchObject({ invoiceForeignId: "invoice-1", banckAccuontForeignId: "bank-1" });
    expect(database.items).toHaveLength(1);
  });
});
