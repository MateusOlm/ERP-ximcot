import { describe, expect, it } from "vitest";
import { CreateEmploymentUsecase } from "@/usecases/employment-usecases/create-employment.usecase";
import { InMemoryEmploymentDb } from "./in-memory-employment-db";

describe("create employment usecase test", () => {
  it("should create a new employment", async () => {
    const database = InMemoryEmploymentDb.create();
    const output = await CreateEmploymentUsecase.create(database).execute({ userForeignId: "user-1", companyForeignId: "company-1" });

    expect(output).toMatchObject({ companyForeignId: "company-1", isEnable: true });
    expect(database.items).toHaveLength(1);
  });
});
