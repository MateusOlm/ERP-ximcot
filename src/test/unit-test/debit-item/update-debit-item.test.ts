import { describe, expect, it } from "vitest";
import { CreateDebitItemUsecase } from "@/usecases/debit-item-usecases/create-debit-item.usecase";
import { UpdateDebitItemUsecase } from "@/usecases/debit-item-usecases/update-debit-item.usecase";
import { InMemoryDebitItemDb } from "./in-memory-debit-item-db";

describe("update debit-item usecase test", () => {
  it("should update an existing debit-item", async () => {
    const database = InMemoryDebitItemDb.create();
    await CreateDebitItemUsecase.create(database).execute({ buyInstallment: 2, date: "2026-09-19", debitForeignId: "debit-1" });

    const output = await UpdateDebitItemUsecase.create(database).execute({ id: database.items[0].id, buyInstallment: 3, date: "2026-10-19", debitForeignId: "debit-1" });

    expect(output).toMatchObject({ buyInstallment: 3 });
  });
});
