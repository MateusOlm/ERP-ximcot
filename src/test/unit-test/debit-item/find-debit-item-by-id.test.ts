import { describe, expect, it } from "vitest";
import { CreateDebitItemUsecase } from "@/usecases/debit-item-usecases/create-debit-item.usecase";
import { FindDebitItemByIdUsecase } from "@/usecases/debit-item-usecases/find-debit-item-by-id.usecase";
import { InMemoryDebitItemDb } from "./in-memory-debit-item-db";

describe("find debit-item usecase test", () => {
  it("should find a debit-item", async () => {
    const database = InMemoryDebitItemDb.create();
    await CreateDebitItemUsecase.create(database).execute({ buyInstallment: 2, date: "2026-09-19", debitForeignId: "debit-1" });

    const output = await FindDebitItemByIdUsecase.create(database).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ buyInstallment: 2, debitForeignId: "debit-1" });
  });
});
