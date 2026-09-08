import { describe, expect, it, } from "vitest";
import { InMemoryProductDb } from "@/test/product/in-memory-product-db";
import { CreateProductUsecase } from "@/usecases/product-usecases/create-product.usecase";

describe("create product usecase test", () => {
  const productDatabase = InMemoryProductDb.create();
  const createProductUsecase = CreateProductUsecase.create(productDatabase);

  it("should create a new product", async () => {
    const product = await createProductUsecase.execute({
      code: "1010",
      description: "Microfone dylan",
      manufactorCode: "UDX",
      manufactor: "Dylan",
      brand: null,
      observation: null,
      taxForeignId: "101",
      taxConfiguration: "00",
      depositForeignId: "90",
      ncm: "200.130.23",
      cest: null,
      productOrigin: "15"
    });

    expect(product).toEqual({
      code: "1010",
      description: "Microfone dylan",
      manufactorCode: "UDX",
      manufactor: "Dylan",
      brand: null,
      observation: null,
      taxForeignId: "101",
      taxConfiguration: "00",
      depositForeignId: "90",
      ncm: "200.130.23",
      cest: null,
      productOrigin: "15",
      enable: true
    });
  });
});
