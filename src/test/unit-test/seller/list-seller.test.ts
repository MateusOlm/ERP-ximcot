import { describe, expect, it } from "vitest";
import { CreateSellerUsecase as CreateSeedUsecase } from "@/usecases/seller-usecases/create-seller.usecase";
import { ListSellerUsecase as ListUsecase } from "@/usecases/seller-usecases/list-seller.usecase";
import { InMemorySellerDb } from "./in-memory-seller-db";

describe("list seller usecase test", () => {
  it("should return a seller list", async () => {
    const database = InMemorySellerDb.create();
    await CreateSeedUsecase.create(database).execute({ name: "Seller A", document: "123", email: null, telephone: null });

    const output = await ListUsecase.create(database).execute();

    expect(output.sellers).toHaveLength(1);
    expect(output.sellers[0]).toMatchObject({ name: "Seller A", isEnable: true });
  });
});
