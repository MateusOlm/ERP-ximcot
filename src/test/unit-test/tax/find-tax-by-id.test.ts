import { describe, expect, it } from "vitest";
import { CreateTaxUsecase as CreateSeedUsecase } from "@/usecases/tax-usecases/create-tax.usecase";
import { FindTaxByIdUsecase as FindUsecase } from "@/usecases/tax-usecases/find-tax-by-id.usecase";
import { InMemoryTaxDb } from "./in-memory-tax-db";

describe("find tax usecase test", () => {
  it("should find a tax", async () => {
    const database = InMemoryTaxDb.create();
    await CreateSeedUsecase.create(database).execute({ aliquotaIcms: 18, aliquotaIpi: 5, productOrigin: "national", taxConfiguration: "standard" });

    const output = await FindUsecase.create(database).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ aliquotaIcms: 18, aliquotaIpi: 5 });
  });
});
