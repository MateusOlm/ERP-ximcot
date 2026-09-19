import { describe, expect, it } from "vitest";
import { Product } from "@/domain/entities/product/product";
import { ListProductUsecase } from "@/usecases/product-usecases/list-product.usecase";
import { InMemoryProductDb } from "./in-memory-product-db";

describe("list product usecase test", () => {
  it("should return a product list", async () => {
    const productDatabase = InMemoryProductDb.create([
      Product.create(undefined, "1010", "Microfone Dylan", "UDX", "Dylan", null, null, "101", "00", "200.130.23", null, "15", true),
    ]);

    const output = await ListProductUsecase.create(productDatabase).execute();

    expect(output).toEqual({
      products: [{
        code: "1010",
        description: "Microfone Dylan",
        manufactorCode: "UDX",
        manufactor: "Dylan",
        brand: null,
        observation: null,
        taxForeignId: "101",
        taxConfiguration: "00",
        ncm: "200.130.23",
        cest: null,
        productOrigin: "15",
        isEnable: true,
      }],
    });
  });
});
