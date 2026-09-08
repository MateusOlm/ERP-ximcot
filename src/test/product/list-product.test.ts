import { describe, expect, it } from "vitest";
import { InMemoryProductDb } from "@/test/product/in-memory-product-db";
import { Product } from "@/domain/entities/product/product";
import { ListProductUsecase } from "@/usecases/product-usecases/list-product.usecase";

describe("list product usecase test", () => {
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
      true,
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
      true,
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
      true,
    ),
  ]);

  const listProductUsecase = ListProductUsecase.create(productDatabase);

  it("should return a product list", async () => {
    const product = await listProductUsecase.execute();

    expect(product).toEqual({
      products: [
        {
          brand: null,
          cest: null,
          code: "1010",
          depositForeignId: "90",
          description: "Microfone dylan",
          manufactor: "Dylan",
          manufactorCode: "UDX",
          ncm: "200.130.23",
          observation: null,
          productOrigin: "15",
          taxConfiguration: "00",
          taxForeignId: "101",
          enable: true,
        },
        {
          brand: null,
          cest: null,
          code: "1011",
          depositForeignId: "90",
          description: "Teclado yamaha",
          manufactor: "Yamaha",
          manufactorCode: "YAT",
          ncm: "200.130.23",
          observation: null,
          productOrigin: "24",
          taxConfiguration: "00",
          taxForeignId: "101",
          enable: true,
        },
        {
          brand: null,
          cest: null,
          code: "1012",
          depositForeignId: "90",
          description: "Caixa de som JBL",
          manufactor: "JBL",
          manufactorCode: "BNA",
          ncm: "200.130.23",
          observation: null,
          productOrigin: "52",
          taxConfiguration: "00",
          taxForeignId: "101",
          enable: true,
        },
      ],
    });
  });
});
