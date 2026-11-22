import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateTaxUsecase as CreateSeedUsecase } from "@/usecases/tax-usecases/create-tax.usecase";
import { ListTaxUsecase as ListUsecase } from "@/usecases/tax-usecases/list-tax.usecase";
import { InMemoryTaxDb, taxInput, taxProductGateway } from "./in-memory-tax-db";

describe("list tax usecase test", () => {
  it("should return a tax list", async () => {
    const database = InMemoryTaxDb.create();
    await CreateSeedUsecase.create(
      database,
      taxProductGateway,
      allowAllPermissionGateway,
    ).execute(taxInput);

    const output = await ListUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute();

    expect(output.taxs).toHaveLength(1);
    expect(output.taxs[0]).toMatchObject({ aliquotaIcms: 18, aliquotaIpi: 5 });
  });
});
