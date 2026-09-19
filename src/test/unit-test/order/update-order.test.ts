import { describe, expect, it } from "vitest";
import { CreateOrderUsecase as CreateSeedUsecase } from "@/usecases/order-usecases/create-order.usecase";
import { UpdateOrderUsecase as UpdateUsecase } from "@/usecases/order-usecases/update-order.usecase";
import { InMemoryOrderDb } from "./in-memory-order-db";

describe("update order usecase test", () => {
  it("should update an existing order", async () => {
    const database = InMemoryOrderDb.create();
    await CreateSeedUsecase.create(database).execute({ orderNumber: 1001, sellerForeignId: "seller-1", clientForeignId: "client-1" });

    const output = await UpdateUsecase.create(database).execute({ id: database.items[0].id, orderNumber: 1002, sellerForeignId: "seller-1", clientForeignId: "client-1" });

    expect(output).toMatchObject({ orderNumber: 1002 });
  });
});
