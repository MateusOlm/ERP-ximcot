import { describe, expect, it } from "vitest";
import { CreateOrderItemUsecase as CreateSeedUsecase } from "@/usecases/order-item-usescases/create-order-item.usecase";
import { CreateOrderItemUsecase as ListUsecase } from "@/usecases/order-item-usescases/list-order-item.usecase";
import { InMemoryOrderItemDb } from "./in-memory-order-item-db";

describe("list order-item usecase test", () => {
  it("should return a order-item list", async () => {
    const database = InMemoryOrderItemDb.create();
    await CreateSeedUsecase.create(database).execute({ productForeignId: "product-1", orderForeignId: "order-1", sellingPrice: 120, discount: 10, quantity: 2 });

    const output = await ListUsecase.create(database).execute();

    expect(output.orderItems).toHaveLength(1);
    expect(output.orderItems[0]).toMatchObject({ sellingPrice: 120, discount: 10, quantity: 2 });
  });
});
