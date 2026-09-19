import { describe, expect, it } from "vitest";
import { CreateDebitUsecase } from "@/usecases/debit-usecases/create-debit.usecase";
import { FindDebitByIdUsecase } from "@/usecases/debit-usecases/find-debit-by-id.usecase";
import { InMemoryDebitDb } from "./in-memory-debit-db";

describe("find debit usecase test", () => {
  it("should find a debit", async () => {
    const database = InMemoryDebitDb.create();
    await CreateDebitUsecase.create(database).execute({ invoiceForeignId: "invoice-1", banckAccuontForeignId: "bank-1" });

    const output = await FindDebitByIdUsecase.create(database).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ invoiceForeignId: "invoice-1", banckAccuontForeignId: "bank-1" });
  });
});
