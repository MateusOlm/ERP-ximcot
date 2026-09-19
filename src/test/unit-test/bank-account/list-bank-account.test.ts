import { describe, expect, it } from "vitest";
import { CreateBankAccountUsecase } from "@/usecases/bank-account-usecases/create-bank-account.usecase";
import { ListBankAccountUsecase } from "@/usecases/bank-account-usecases/list-bank-account.usecase";
import { InMemoryBankAccountDb } from "./in-memory-bank-account-db";

describe("list bank-account usecase test", () => {
  it("should return a bank-account list", async () => {
    const database = InMemoryBankAccountDb.create();
    await CreateBankAccountUsecase.create(database).execute({ bank: "Banco do Brasil" });

    const output = await ListBankAccountUsecase.create(database).execute();

    expect(output.bankAccounts).toHaveLength(1);
    expect(output.bankAccounts[0]).toMatchObject({ bank: "Banco do Brasil" });
  });
});
