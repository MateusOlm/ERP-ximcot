import { describe, expect, it } from "vitest";
import { CreateDepositItemUsecase as CreateSeedUsecase } from "@/usecases/deposit-item-usecases/create-deposit-item.usecase";
import { ListDepositItemUsecase as ListUsecase } from "@/usecases/deposit-item-usecases/list-deposit-item.usecase";
import { InMemoryDepositItemDb } from "./in-memory-deposit-item-db";

describe("list deposit-item usecase test", () => {
  it("should return a deposit-item list", async () => {
    const database = InMemoryDepositItemDb.create();
    await CreateSeedUsecase.create(database).execute({ depositForeignId: "deposit-1", productForeignId: "product-1" });

    const output = await ListUsecase.create(database).execute({ depositForeignId: "deposit-1" });

    expect(output.depositItems).toHaveLength(1);
    expect(output.depositItems[0]).toMatchObject({ depositForeignId: "deposit-1", productForeignId: "product-1", quantity: 0 });
  });
});
