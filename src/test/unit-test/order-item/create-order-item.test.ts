import { describe, expect, it } from "vitest";
import { CreateOrderItemUsecase } from "@/usecases/order-item-usescases/create-order-item.usecase";
import { InMemoryOrderItemDb } from "./in-memory-order-item-db";

describe("create order-item usecase test", () => {
  it("should create a new order-item", async () => {
    const database = InMemoryOrderItemDb.create();
    const output = await CreateOrderItemUsecase.create(database).execute({ productForeignId: "product-1", orderForeignId: "order-1", sellingPrice: 120, discount: 10, quantity: 2 });

    expect(output).toMatchObject({ sellingPrice: 120, discount: 10, quantity: 2 });
    expect(database.items).toHaveLength(1);
  });

  it("should reject negative price, discount or quantity", async () => {
    const database = InMemoryOrderItemDb.create();

    await expect(
      CreateOrderItemUsecase.create(database).execute({
        productForeignId: "product-1",
        orderForeignId: "order-1",
        sellingPrice: -1,
        discount: -1,
        quantity: -1,
      }),
    ).rejects.toThrow();
  });
});
