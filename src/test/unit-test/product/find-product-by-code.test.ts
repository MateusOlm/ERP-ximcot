import { describe, expect, it } from "vitest";
import { Product } from "@/domain/entities/product/product";
import { FindProductByCodeUsecase } from "@/usecases/product-usecases/find-product-by-code.usecase";
import { InMemoryProductDb } from "./in-memory-product-db";

describe("find product by code usecase test", () => {
  it("should find a product by code", async () => {
    const product = Product.create(undefined, "1010", "Microfone Dylan", "UDX", "Dylan", null, null, "101", "00", "200.130.23", null, "15", true);
    const database = InMemoryProductDb.create([product]);

    const output = await FindProductByCodeUsecase.create(database).execute({ code: "1010" });

    expect(output).toMatchObject({ code: "1010", description: "Microfone Dylan", isEnable: true });
  });
});
