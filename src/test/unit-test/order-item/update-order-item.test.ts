import { describe, expect, it } from "vitest";
import { CreateOrderItemUsecase as CreateSeedUsecase } from "@/usecases/order-item-usescases/create-order-item.usecase";
import { UpdateOrderItemUsecase as UpdateUsecase } from "@/usecases/order-item-usescases/update-order-item.usecase";
import { InMemoryOrderItemDb } from "./in-memory-order-item-db";

describe("update order-item usecase test", () => {
  it("should update an existing order-item", async () => {
    const database = InMemoryOrderItemDb.create();
    await CreateSeedUsecase.create(database).execute({ productForeignId: "product-1", orderForeignId: "order-1", sellingPrice: 120, discount: 10, quantity: 2 });

    const output = await UpdateUsecase.create(database).execute({ productForeignId: database.items[0].productForeignId, orderForeignId: database.items[0].orderForeignId, sellingPrice: 110, discount: 5, quantity: 3 });

    expect(output).toMatchObject({ sellingPrice: 110, discount: 5, quantity: 3 });
  });
});
