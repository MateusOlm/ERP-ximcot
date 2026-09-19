import { describe, expect, it } from "vitest";
import { CreateDebitUsecase } from "@/usecases/debit-usecases/create-debit.usecase";
import { UpdateDebitUsecase } from "@/usecases/debit-usecases/update-debit.usecase";
import { InMemoryDebitDb } from "./in-memory-debit-db";

describe("update debit usecase test", () => {
  it("should update an existing debit", async () => {
    const database = InMemoryDebitDb.create();
    await CreateDebitUsecase.create(database).execute({ invoiceForeignId: "invoice-1", banckAccuontForeignId: "bank-1" });

    const output = await UpdateDebitUsecase.create(database).execute({ id: database.items[0].id, instant: "2026-09-19T12:00:00Z", invoiceForeignId: "invoice-2", banckAccuontForeignId: "bank-1" });

    expect(output).toMatchObject({ invoiceForeignId: "invoice-2" });
  });
});
