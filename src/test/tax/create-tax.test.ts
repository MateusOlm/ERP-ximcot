import { describe, expect, it } from "vitest";
import { InMemoryTaxDb } from "./in-memory-tax-db";
import { CreateTaxUsecase } from "@/usecases/tax-usecases/create-tax.usecase";

describe("create tax usecase test", () => {
  const taxDatabase = InMemoryTaxDb.create([]);
  const createTaxUsecase = CreateTaxUsecase.create(taxDatabase);

  it("should create a new tax", async () => {
    const tax = await createTaxUsecase.execute({
      aliquotaIcms: 20,
      aliquotaIpi: 0,
      icms: 400,
      ipi: 0,
    });

    expect(tax).toEqual({
      aliquotaIcms: 20,
      aliquotaIpi: 0,
      icms: 400,
      ipi: 0,
    });
  });
});
