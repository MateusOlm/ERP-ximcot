import { describe, expect, it } from "vitest";
import { CreateDepositItemUsecase as CreateSeedUsecase } from "@/usecases/deposit-item-usecases/create-deposit-item.usecase";
import { UpdateDepositItemUsecase as UpdateUsecase } from "@/usecases/deposit-item-usecases/update-deposit-item.usecase";
import { InMemoryDepositItemDb } from "./in-memory-deposit-item-db";

describe("update deposit-item usecase test", () => {
  it("should update an existing deposit-item", async () => {
    const database = InMemoryDepositItemDb.create();
    await CreateSeedUsecase.create(database).execute({ depositForeignId: "deposit-1", productForeignId: "product-1" });

    const output = await UpdateUsecase.create(database).execute({ depositForeignId: database.items[0].depositForeignId, productForeignId: database.items[0].productForeignId, quantity: 8 });

    expect(output).toMatchObject({ quantity: 8 });
  });

  it("should reject a negative quantity", async () => {
    const database = InMemoryDepositItemDb.create();
    await CreateSeedUsecase.create(database).execute({ depositForeignId: "deposit-1", productForeignId: "product-1" });

    await expect(
      UpdateUsecase.create(database).execute({
        depositForeignId: "deposit-1",
        productForeignId: "product-1",
        quantity: -1,
      }),
    ).rejects.toThrow();
  });
});
