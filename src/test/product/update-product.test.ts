import { describe, expect, it } from "vitest";
import { InMemoryProductDb } from "@/test/product/in-memory-product-db";
import { UpdateProductUsecase } from "@/usecases/product-usecases/update-product.usecase";
import { Product } from "@/domain/entities/product/product";

describe("create product usecase test", () => {
  const productDatabase = InMemoryProductDb.create([
    Product.create(
      undefined,
      "1010",
      "Microfone dylan",
      "UDX",
      "Dylan",
      null,
      null,
      "101",
      "00",
      "90",
      "200.130.23",
      null,
      "15",
      true
    ),
    Product.create(
      undefined,
      "1011",
      "Teclado yamaha",
      "YAT",
      "Yamaha",
      null,
      null,
      "101",
      "00",
      "90",
      "200.130.23",
      null,
      "24",
      true
    ),
    Product.create(
      undefined,
      "1012",
      "Caixa de som JBL",
      "BNA",
      "JBL",
      null,
      null,
      "101",
      "00",
      "90",
      "200.130.23",
      null,
      "52",
      true
    ),
  ]);

  const updateProductUsecase = UpdateProductUsecase.create(productDatabase);

  it("should update a existy product", async () => {
    const product = await updateProductUsecase.execute({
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
      enable: false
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
      enable: false
    });
  });
});
