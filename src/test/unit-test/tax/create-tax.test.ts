import { describe, expect, it } from "vitest";
import { CreateTaxUsecase } from "@/usecases/tax-usecases/create-tax.usecase";
import { InMemoryTaxDb } from "./in-memory-tax-db";

describe("create tax usecase test", () => {
  it("should create a new tax", async () => {
    const database = InMemoryTaxDb.create();
    const output = await CreateTaxUsecase.create(database).execute({ aliquotaIcms: 18, aliquotaIpi: 5, productOrigin: "national", taxConfiguration: "standard" });

    expect(output).toMatchObject({ aliquotaIcms: 18, aliquotaIpi: 5 });
    expect(database.items).toHaveLength(1);
  });

  it("should reject negative tax rates and values", async () => {
    const database = InMemoryTaxDb.create();

    await expect(
      CreateTaxUsecase.create(database).execute({
        aliquotaIcms: -1,
        aliquotaIpi: -1,
        productOrigin: "national",
        taxConfiguration: "standard",
      }),
    ).rejects.toThrow();
  });
});
