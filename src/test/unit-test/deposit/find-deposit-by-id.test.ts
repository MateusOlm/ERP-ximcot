import { describe, expect, it } from "vitest";
import { CreateDepositUsecase } from "@/usecases/deposit-usecases/create-deposit.usecase";
import { FindDepositByIdUsecase } from "@/usecases/deposit-usecases/find-deposit-by-id.usecase";
import { InMemoryDepositDb } from "./in-memory-deposit-db";

describe("find deposit usecase test", () => {
  it("should find a deposit", async () => {
    const database = InMemoryDepositDb.create();
    await CreateDepositUsecase.create(database).execute({ name: "Estoque principal" });

    const output = await FindDepositByIdUsecase.create(database).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ name: "Estoque principal" });
  });
});
