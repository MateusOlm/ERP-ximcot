import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateProductTypeUsecase as CreateSeedUsecase } from "@/usecases/product-type-usecases/create-product-type.usecase";
import { ListProductTypeUsecase as ListUsecase } from "@/usecases/product-type-usecases/list-product-type.usecase";
import { InMemoryProductTypeDb } from "./in-memory-product-type-db";

describe("list product-type usecase test", () => {
  it("should return a product-type list", async () => {
    const database = InMemoryProductTypeDb.create();
    await CreateSeedUsecase.create(database, allowAllPermissionGateway).execute(
      { type: "Merchandise", isSalable: true },
    );

    const output = await ListUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute();

    expect(output.productTypes).toHaveLength(1);
    expect(output.productTypes[0]).toMatchObject({
      type: "Merchandise",
      isSalable: true,
    });
  });
});
