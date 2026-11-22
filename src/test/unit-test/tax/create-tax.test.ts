import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateTaxUsecase } from "@/usecases/tax-usecases/create-tax.usecase";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { InMemoryTaxDb, taxInput, taxProductGateway } from "./in-memory-tax-db";

describe("create tax usecase test", () => {
  it("should create a new tax", async () => {
    const database = InMemoryTaxDb.create();
    const output = await CreateTaxUsecase.create(
      database,
      taxProductGateway,
      allowAllPermissionGateway,
    ).execute(taxInput);

    expect(output).toMatchObject({ aliquotaIcms: 18, aliquotaIpi: 5 });
    expect(database.items).toHaveLength(1);
  });

  it("should reject negative tax rates and values", async () => {
    const database = InMemoryTaxDb.create();

    await expect(
      CreateTaxUsecase.create(
        database,
        taxProductGateway,
        allowAllPermissionGateway,
      ).execute({
        ...taxInput,
        aliquotaIcms: -1,
        aliquotaIpi: -1,
      }),
    ).rejects.toThrow();
  });

  it("should reject a second tax configuration for the same product", async () => {
    const database = InMemoryTaxDb.create();
    const usecase = CreateTaxUsecase.create(
      database,
      taxProductGateway,
      allowAllPermissionGateway,
    );

    await usecase.execute(taxInput);

    await expect(usecase.execute(taxInput)).rejects.toBeInstanceOf(
      ResourceAlreadyExistError,
    );
  });
});
