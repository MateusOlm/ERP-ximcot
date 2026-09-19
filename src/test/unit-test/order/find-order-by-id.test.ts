import { describe, expect, it } from "vitest";
import { CreateOrderUsecase as CreateSeedUsecase } from "@/usecases/order-usecases/create-order.usecase";
import { FindOrderByIdUsecase as FindUsecase } from "@/usecases/order-usecases/find-order-by-id.usecase";
import { InMemoryOrderDb } from "./in-memory-order-db";

describe("find order usecase test", () => {
  it("should find a order", async () => {
    const database = InMemoryOrderDb.create();
    await CreateSeedUsecase.create(database).execute({ orderNumber: 1001, sellerForeignId: "seller-1", clientForeignId: "client-1" });

    const output = await FindUsecase.create(database).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ orderNumber: 1001 });
  });
});
