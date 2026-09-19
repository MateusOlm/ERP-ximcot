import { describe, expect, it } from "vitest";
import { CreateDebitItemUsecase } from "@/usecases/debit-item-usecases/create-debit-item.usecase";
import { InMemoryDebitItemDb } from "./in-memory-debit-item-db";

describe("create debit-item usecase test", () => {
  it("should create a new debit-item", async () => {
    const database = InMemoryDebitItemDb.create();
    const output = await CreateDebitItemUsecase.create(database).execute({ buyInstallment: 2, date: "2026-09-19", debitForeignId: "debit-1" });

    expect(output).toMatchObject({ buyInstallment: 2, debitForeignId: "debit-1" });
    expect(database.items).toHaveLength(1);
  });

  it("should reject a negative installment", async () => {
    const database = InMemoryDebitItemDb.create();

    await expect(
      CreateDebitItemUsecase.create(database).execute({
        buyInstallment: -1,
        date: "2026-09-19",
        debitForeignId: "debit-1",
      }),
    ).rejects.toThrow();
  });
});
