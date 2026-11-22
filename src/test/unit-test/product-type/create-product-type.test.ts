import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateProductTypeUsecase } from "@/usecases/product-type-usecases/create-product-type.usecase";
import { InMemoryProductTypeDb } from "./in-memory-product-type-db";

describe("create product-type usecase test", () => {
  it("should create a new product-type", async () => {
    const database = InMemoryProductTypeDb.create();
    const output = await CreateProductTypeUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ type: "Merchandise", isSalable: true });

    expect(output).toMatchObject({ type: "Merchandise", isSalable: true });
    expect(database.items).toHaveLength(1);
  });
});
