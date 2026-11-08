import { describe, expect, it } from "vitest";
import { CreateTaxUsecase as CreateSeedUsecase } from "@/usecases/tax-usecases/create-tax.usecase";
import { UpdateTaxUsecase as UpdateUsecase } from "@/usecases/tax-usecases/update-tax.usecase";
import { InMemoryTaxDb } from "./in-memory-tax-db";

describe("update tax usecase test", () => {
  it("should update an existing tax", async () => {
    const database = InMemoryTaxDb.create();
    await CreateSeedUsecase.create(database).execute({ aliquotaIcms: 18, aliquotaIpi: 5, productOrigin: "national", taxConfiguration: "standard" });

    const output = await UpdateUsecase.create(database).execute({ id: database.items[0].id, aliquotaIcms: 20, aliquotaIpi: 4, productOrigin: "imported", taxConfiguration: "special" });

    expect(output).toMatchObject({ aliquotaIcms: 20, aliquotaIpi: 4 });
  });
});
