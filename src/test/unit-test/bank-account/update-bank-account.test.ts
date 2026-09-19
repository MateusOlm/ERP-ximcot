import { describe, expect, it } from "vitest";
import { CreateBankAccountUsecase } from "@/usecases/bank-account-usecases/create-bank-account.usecase";
import { UpdateBankAccountUsecase } from "@/usecases/bank-account-usecases/update-bank-account.usecase";
import { InMemoryBankAccountDb } from "./in-memory-bank-account-db";

describe("update bank-account usecase test", () => {
  it("should update an existing bank-account", async () => {
    const database = InMemoryBankAccountDb.create();
    await CreateBankAccountUsecase.create(database).execute({ bank: "Banco do Brasil" });

    const output = await UpdateBankAccountUsecase.create(database).execute({ id: database.items[0].id, bank: "Caixa" });

    expect(output).toMatchObject({ bank: "Caixa" });
  });
});
