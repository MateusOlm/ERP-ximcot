import { describe, expect, it } from "vitest";
import { CreateEmploymentUsecase as CreateSeedUsecase } from "@/usecases/employment-usecases/create-employment.usecase";
import { UpdateEmploymentUsecase as UpdateUsecase } from "@/usecases/employment-usecases/update-employment.usecase";
import { InMemoryEmploymentDb } from "./in-memory-employment-db";

describe("update employment usecase test", () => {
  it("should update an existing employment", async () => {
    const database = InMemoryEmploymentDb.create();
    await CreateSeedUsecase.create(database).execute({ userForeignId: "user-1", companyForeignId: "company-1" });

    const output = await UpdateUsecase.create(database).execute({ userForeignId: database.items[0].userForeignId, companyForeignId: database.items[0].companyForeignId });

    expect(output).toMatchObject({ companyForeignId: "company-1", isEnable: true });
  });
});
