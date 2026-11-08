import { describe, expect, it } from "vitest";
import { CreateSellerUsecase as CreateSeedUsecase } from "@/usecases/seller-usecases/create-seller.usecase";
import { FindSellerByIdUsecase as FindUsecase } from "@/usecases/seller-usecases/find-seller-by-id.usecase";
import { InMemorySellerDb } from "./in-memory-seller-db";

describe("find seller usecase test", () => {
  it("should find a seller", async () => {
    const database = InMemorySellerDb.create();
    await CreateSeedUsecase.create(database).execute({ name: "Seller A", document: "123", email: null, telephone: null });

    const output = await FindUsecase.create(database).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ name: "Seller A", isEnable: true });
  });
});
