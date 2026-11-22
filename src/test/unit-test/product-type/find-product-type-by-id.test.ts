import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateProductTypeUsecase as CreateSeedUsecase } from "@/usecases/product-type-usecases/create-product-type.usecase";
import { FindProductTypeByIdUsecase as FindUsecase } from "@/usecases/product-type-usecases/find-product-type-by-id.usecase";
import { InMemoryProductTypeDb } from "./in-memory-product-type-db";

describe("find product-type usecase test", () => {
  it("should find a product-type", async () => {
    const database = InMemoryProductTypeDb.create();
    await CreateSeedUsecase.create(database, allowAllPermissionGateway).execute(
      { type: "Merchandise", isSalable: true },
    );

    const output = await FindUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ type: "Merchandise", isSalable: true });
  });
});
