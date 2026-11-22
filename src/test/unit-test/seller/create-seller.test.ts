import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateSellerUsecase } from "@/usecases/seller-usecases/create-seller.usecase";
import { InMemorySellerDb } from "./in-memory-seller-db";

describe("create seller usecase test", () => {
  it("should create a new seller", async () => {
    const database = InMemorySellerDb.create();
    const output = await CreateSellerUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({
      name: "Seller A",
      document: "123",
      email: null,
      telephone: null,
    });

    expect(output).toMatchObject({ name: "Seller A", isEnable: true });
    expect(database.items).toHaveLength(1);
  });
});
