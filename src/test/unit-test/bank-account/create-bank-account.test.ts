import { describe, expect, it } from "vitest";
import { CreateBankAccountUsecase } from "@/usecases/bank-account-usecases/create-bank-account.usecase";
import { InMemoryBankAccountDb } from "./in-memory-bank-account-db";

describe("create bank-account usecase test", () => {
  it("should create a new bank-account", async () => {
    const database = InMemoryBankAccountDb.create();
    const output = await CreateBankAccountUsecase.create(database).execute({ bank: "Banco do Brasil" });

    expect(output).toMatchObject({ bank: "Banco do Brasil" });
    expect(database.items).toHaveLength(1);
  });
});
