import { describe, expect, it } from "vitest";
import { CreateTaxUsecase as CreateSeedUsecase } from "@/usecases/tax-usecases/create-tax.usecase";
import { ListTaxUsecase as ListUsecase } from "@/usecases/tax-usecases/list-tax.usecase";
import { InMemoryTaxDb } from "./in-memory-tax-db";

describe("list tax usecase test", () => {
  it("should return a tax list", async () => {
    const database = InMemoryTaxDb.create();
    await CreateSeedUsecase.create(database).execute({ aliquotaIcms: 18, aliquotaIpi: 5, icms: 180, ipi: 50 });

    const output = await ListUsecase.create(database).execute();

    expect(output.taxs).toHaveLength(1);
    expect(output.taxs[0]).toMatchObject({ aliquotaIcms: 18, aliquotaIpi: 5 });
  });
});
