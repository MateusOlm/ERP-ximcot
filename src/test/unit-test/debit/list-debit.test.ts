import { describe, expect, it } from "vitest";
import { CreateDebitUsecase } from "@/usecases/debit-usecases/create-debit.usecase";
import { ListDebitUsecase } from "@/usecases/debit-usecases/list-debit.usecase";
import { InMemoryDebitDb } from "./in-memory-debit-db";

describe("list debit usecase test", () => {
  it("should return a debit list", async () => {
    const database = InMemoryDebitDb.create();
    await CreateDebitUsecase.create(database).execute({ invoiceForeignId: "invoice-1", banckAccuontForeignId: "bank-1" });

    const output = await ListDebitUsecase.create(database).execute();

    expect(output.debits).toHaveLength(1);
    expect(output.debits[0]).toMatchObject({ invoiceForeignId: "invoice-1", banckAccuontForeignId: "bank-1" });
  });
});
