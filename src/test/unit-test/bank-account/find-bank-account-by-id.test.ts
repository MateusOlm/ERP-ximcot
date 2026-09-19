import { describe, expect, it } from "vitest";
import { CreateBankAccountUsecase } from "@/usecases/bank-account-usecases/create-bank-account.usecase";
import { FindBankAccountByIdUsecase } from "@/usecases/bank-account-usecases/find-bank-account-by-id.usecase";
import { InMemoryBankAccountDb } from "./in-memory-bank-account-db";

describe("find bank-account usecase test", () => {
  it("should find a bank-account", async () => {
    const database = InMemoryBankAccountDb.create();
    await CreateBankAccountUsecase.create(database).execute({ bank: "Banco do Brasil" });

    const output = await FindBankAccountByIdUsecase.create(database).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ bank: "Banco do Brasil" });
  });
});
