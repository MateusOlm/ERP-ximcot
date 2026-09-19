import { describe, expect, it } from "vitest";
import { CreateDepositItemUsecase } from "@/usecases/deposit-item-usecases/create-deposit-item.usecase";
import { InMemoryDepositItemDb } from "./in-memory-deposit-item-db";

describe("create deposit-item usecase test", () => {
  it("should create a new deposit-item", async () => {
    const database = InMemoryDepositItemDb.create();
    const output = await CreateDepositItemUsecase.create(database).execute({ depositForeignId: "deposit-1", productForeignId: "product-1" });

    expect(output).toMatchObject({ depositForeignId: "deposit-1", productForeignId: "product-1", quantity: 0 });
    expect(database.items).toHaveLength(1);
  });
});
