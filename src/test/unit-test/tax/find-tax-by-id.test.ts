import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateTaxUsecase as CreateSeedUsecase } from "@/usecases/tax-usecases/create-tax.usecase";
import { FindTaxByIdUsecase as FindUsecase } from "@/usecases/tax-usecases/find-tax-by-id.usecase";
import { InMemoryTaxDb, taxInput, taxProductGateway } from "./in-memory-tax-db";

describe("find tax usecase test", () => {
  it("should find a tax", async () => {
    const database = InMemoryTaxDb.create();
    await CreateSeedUsecase.create(
      database,
      taxProductGateway,
      allowAllPermissionGateway,
    ).execute(taxInput);

    const output = await FindUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ aliquotaIcms: 18, aliquotaIpi: 5 });
  });
});
