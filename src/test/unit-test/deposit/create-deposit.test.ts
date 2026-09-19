import { describe, expect, it } from "vitest";
import { CreateDepositUsecase } from "@/usecases/deposit-usecases/create-deposit.usecase";
import { InMemoryDepositDb } from "./in-memory-deposit-db";

describe("create deposit usecase test", () => {
  it("should create a new deposit", async () => {
    const database = InMemoryDepositDb.create();
    const output = await CreateDepositUsecase.create(database).execute({ name: "Estoque principal" });

    expect(output).toMatchObject({ name: "Estoque principal" });
    expect(database.items).toHaveLength(1);
  });
});
