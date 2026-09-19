import { describe, expect, it } from "vitest";
import { CreateDepositUsecase } from "@/usecases/deposit-usecases/create-deposit.usecase";
import { ListDepositUsecase } from "@/usecases/deposit-usecases/list-deposit.usecase";
import { InMemoryDepositDb } from "./in-memory-deposit-db";

describe("list deposit usecase test", () => {
  it("should return a deposit list", async () => {
    const database = InMemoryDepositDb.create();
    await CreateDepositUsecase.create(database).execute({ name: "Estoque principal" });

    const output = await ListDepositUsecase.create(database).execute();

    expect(output.deposits).toHaveLength(1);
    expect(output.deposits[0]).toMatchObject({ name: "Estoque principal" });
  });
});
