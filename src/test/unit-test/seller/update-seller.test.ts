import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateSellerUsecase as CreateSeedUsecase } from "@/usecases/seller-usecases/create-seller.usecase";
import { UpdateSellerUsecase as UpdateUsecase } from "@/usecases/seller-usecases/update-seller.usecase";
import { InMemorySellerDb } from "./in-memory-seller-db";

describe("update seller usecase test", () => {
  it("should update an existing seller", async () => {
    const database = InMemorySellerDb.create();
    await CreateSeedUsecase.create(database, allowAllPermissionGateway).execute(
      { name: "Seller A", document: "123", email: null, telephone: null },
    );

    const output = await UpdateUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({
      id: database.items[0].id,
      name: "Seller B",
      document: "123",
      email: null,
      telephone: null,
      isEnable: false,
    });

    expect(output).toMatchObject({ name: "Seller B", isEnable: false });
  });
});
