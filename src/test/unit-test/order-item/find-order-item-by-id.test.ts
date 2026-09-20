import { describe, expect, it } from "vitest";
import { CreateOrderItemUsecase as CreateSeedUsecase } from "@/usecases/order-item-usescases/create-order-item.usecase";
import { FindOrderItemByIdUsecase as FindUsecase } from "@/usecases/order-item-usescases/find-order-item-by-id.usecase";
import { InMemoryOrderItemDb } from "./in-memory-order-item-db";

describe("find order-item usecase test", () => {
  it("should find a order-item", async () => {
    const database = InMemoryOrderItemDb.create();
    await CreateSeedUsecase.create(database).execute({ productForeignId: "product-1", orderForeignId: "order-1", sellingPrice: 120, discount: 10, quantity: 2 });

    const output = await FindUsecase.create(database).execute({ id: database.items[0].productForeignId });

    expect(output).toMatchObject({ sellingPrice: 120, discount: 10, quantity: 2 });
  });
});
