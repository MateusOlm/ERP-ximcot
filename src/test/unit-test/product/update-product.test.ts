import { describe, expect, it } from "vitest";
import { Product } from "@/domain/entities/product/product";
import { UpdateProductUsecase } from "@/usecases/product-usecases/update-product.usecase";
import { InMemoryProductDb } from "./in-memory-product-db";

describe("update product usecase test", () => {
  it("should update an existing product", async () => {
    const current = Product.create(undefined, "1010", "Microfone Dylan", "UDX", "Dylan", null, null, "101", "00", "200.130.23", null, "15", true);
    const productDatabase = InMemoryProductDb.create([current]);

    const output = await UpdateProductUsecase.create(productDatabase).execute({
      id: current.id,
      code: "1010",
      description: "Microfone atualizado",
      manufactorCode: "UDX",
      manufactor: "Dylan",
      brand: null,
      observation: null,
      taxForeignId: "101",
      taxConfiguration: "00",
      ncm: "200.130.23",
      cest: null,
      productOrigin: "15",
      isEnable: false,
    });

    expect(output).toMatchObject({ code: "1010", description: "Microfone atualizado", isEnable: false });
    expect(productDatabase.items).toHaveLength(1);
  });
});
