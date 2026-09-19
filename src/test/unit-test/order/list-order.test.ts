import { describe, expect, it } from "vitest";
import { CreateOrderUsecase as CreateSeedUsecase } from "@/usecases/order-usecases/create-order.usecase";
import { ListOrderUsecase as ListUsecase } from "@/usecases/order-usecases/list-order.usecase";
import { InMemoryOrderDb } from "./in-memory-order-db";

describe("list order usecase test", () => {
  it("should return a order list", async () => {
    const database = InMemoryOrderDb.create();
    await CreateSeedUsecase.create(database).execute({ orderNumber: 1001, sellerForeignId: "seller-1", clientForeignId: "client-1" });

    const output = await ListUsecase.create(database).execute();

    expect(output.orders).toHaveLength(1);
    expect(output.orders[0]).toMatchObject({ orderNumber: 1001 });
  });
});
