import { describe, expect, it } from "vitest";
import { CreateDepositUsecase } from "@/usecases/deposit-usecases/create-deposit.usecase";
import { UpdateDepositUsecase } from "@/usecases/deposit-usecases/update-deposit.usecase";
import { InMemoryDepositDb } from "./in-memory-deposit-db";

describe("update deposit usecase test", () => {
  it("should update an existing deposit", async () => {
    const database = InMemoryDepositDb.create();
    await CreateDepositUsecase.create(database).execute({ name: "Estoque principal" });

    const output = await UpdateDepositUsecase.create(database).execute({ id: database.items[0].id, name: "Estoque central" });

    expect(output).toMatchObject({ name: "Estoque central" });
  });
});
