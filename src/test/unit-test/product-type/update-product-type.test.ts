import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateProductTypeUsecase as CreateSeedUsecase } from "@/usecases/product-type-usecases/create-product-type.usecase";
import { UpdateProductTypeUsecase as UpdateUsecase } from "@/usecases/product-type-usecases/update-product-type.usecase";
import { InMemoryProductTypeDb } from "./in-memory-product-type-db";

describe("update product-type usecase test", () => {
  it("should update an existing product-type", async () => {
    const database = InMemoryProductTypeDb.create();
    await CreateSeedUsecase.create(database, allowAllPermissionGateway).execute(
      { type: "Merchandise", isSalable: true },
    );

    const output = await UpdateUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({
      id: database.items[0].id,
      type: "Raw material",
      isSalable: false,
    });

    expect(output).toMatchObject({ type: "Raw material", isSalable: false });
  });
});
