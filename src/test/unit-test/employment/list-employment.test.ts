import { describe, expect, it } from "vitest";
import { CreateEmploymentUsecase as CreateSeedUsecase } from "@/usecases/employment-usecases/create-employment.usecase";
import { ListEmploymentUsecase as ListUsecase } from "@/usecases/employment-usecases/list-employment.usecase";
import { InMemoryEmploymentDb } from "./in-memory-employment-db";

describe("list employment usecase test", () => {
  it("should return a employment list", async () => {
    const database = InMemoryEmploymentDb.create();
    await CreateSeedUsecase.create(database).execute({ userForeignId: "user-1", companyForeignId: "company-1" });

    const output = await ListUsecase.create(database).execute({ username: "user-1" });

    expect(output.employments).toHaveLength(1);
    expect(output.employments[0]).toMatchObject({ companyForeignId: "company-1", isEnable: true });
  });
});
