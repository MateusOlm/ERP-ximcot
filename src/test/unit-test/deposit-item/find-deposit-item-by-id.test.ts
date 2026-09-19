import { describe, expect, it } from "vitest";
import { CreateDepositItemUsecase as CreateSeedUsecase } from "@/usecases/deposit-item-usecases/create-deposit-item.usecase";
import { FindDepositItemByIdUsecase as FindUsecase } from "@/usecases/deposit-item-usecases/find-deposit-item-by-id.usecase";
import { InMemoryDepositItemDb } from "./in-memory-deposit-item-db";

describe("find deposit-item usecase test", () => {
  it("should find a deposit-item", async () => {
    const database = InMemoryDepositItemDb.create();
    await CreateSeedUsecase.create(database).execute({ depositForeignId: "deposit-1", productForeignId: "product-1" });

    const output = await FindUsecase.create(database).execute({ depositForeignId: database.items[0].depositForeignId, productForeignId: database.items[0].productForeignId });

    expect(output).toMatchObject({ depositForeignId: "deposit-1", productForeignId: "product-1", quantity: 0 });
  });
});
