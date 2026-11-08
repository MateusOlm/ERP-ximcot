import { describe, expect, it } from "vitest";
import { CreateEmploymentUsecase as CreateSeedUsecase } from "@/usecases/employment-usecases/create-employment.usecase";
import { FindEmploymentByUserFkAndCompanyFkUsecase as FindUsecase } from "@/usecases/employment-usecases/find-employment-by-user-fk-and-company-fk.usecase";
import { InMemoryEmploymentDb } from "./in-memory-employment-db";

describe("find employment usecase test", () => {
  it("should find a employment", async () => {
    const database = InMemoryEmploymentDb.create();
    await CreateSeedUsecase.create(database).execute({ userForeignId: "user-1", companyForeignId: "company-1" });

    const output = await FindUsecase.create(database).execute({ userForeignId: database.items[0].userForeignId, companyForeignId: database.items[0].companyForeignId });

    expect(output).toMatchObject({ companyForeignId: "company-1", isEnable: true });
  });
});
