import { describe, expect, it } from "vitest";
import { InMemoryTaxDb } from "./in-memory-tax-db";
import { Tax } from "@/domain/entities/tax/tax";
import { ListTaxUsecase } from "@/usecases/tax-usecases/list-tax.usecase";

describe("list tax usecase test", () => {
  const taxDatabase = InMemoryTaxDb.create([
    Tax.create(undefined, 20, 0, 400, 0),
  ]);
  const listTaxUsecase = ListTaxUsecase.create(taxDatabase);

  it("should return a tax list", async () => {
    const taxs = await listTaxUsecase.execute();

    expect(taxs).toEqual({
      taxs: [
        {
          aliquotaIcms: 20,
          aliquotaIpi: 0,
          icms: 400,
          ipi: 0,
        },
      ],
    });
  });
});
