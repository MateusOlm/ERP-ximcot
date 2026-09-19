import { describe, expect, it } from "vitest";
import { CreateDebitItemUsecase } from "@/usecases/debit-item-usecases/create-debit-item.usecase";
import { ListDebitItemUsecase } from "@/usecases/debit-item-usecases/list-debit-item.usecase";
import { InMemoryDebitItemDb } from "./in-memory-debit-item-db";

describe("list debit-item usecase test", () => {
  it("should return a debit-item list", async () => {
    const database = InMemoryDebitItemDb.create();
    await CreateDebitItemUsecase.create(database).execute({ buyInstallment: 2, date: "2026-09-19", debitForeignId: "debit-1" });

    const output = await ListDebitItemUsecase.create(database).execute();

    expect(output.debitItems).toHaveLength(1);
    expect(output.debitItems[0]).toMatchObject({ buyInstallment: 2, debitForeignId: "debit-1" });
  });
});
