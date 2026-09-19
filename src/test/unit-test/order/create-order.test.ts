import { describe, expect, it } from "vitest";
import { CreateOrderUsecase } from "@/usecases/order-usecases/create-order.usecase";
import { InMemoryOrderDb } from "./in-memory-order-db";

describe("create order usecase test", () => {
  it("should create a new order", async () => {
    const database = InMemoryOrderDb.create();
    const output = await CreateOrderUsecase.create(database).execute({ orderNumber: 1001, sellerForeignId: "seller-1", clientForeignId: "client-1" });

    expect(output).toMatchObject({ orderNumber: 1001 });
    expect(database.items).toHaveLength(1);
  });

  it("should reject a negative order number", async () => {
    const database = InMemoryOrderDb.create();

    await expect(
      CreateOrderUsecase.create(database).execute({
        orderNumber: -1,
        sellerForeignId: "seller-1",
        clientForeignId: "client-1",
      }),
    ).rejects.toThrow();
  });
});
