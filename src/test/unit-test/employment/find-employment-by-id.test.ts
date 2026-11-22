import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateEmploymentUsecase as CreateSeedUsecase } from "@/usecases/employment-usecases/create-employment.usecase";
import { FindEmploymentByUserFkAndCompanyFkUsecase as FindUsecase } from "@/usecases/employment-usecases/find-employment-by-user-fk-and-company-fk.usecase";
import { InMemoryEmploymentDb } from "./in-memory-employment-db";
import { branch, createBranchDatabase } from "./employment-test-fixture";

describe("find employment usecase test", () => {
  it("should find a employment", async () => {
    const database = InMemoryEmploymentDb.create();
    await CreateSeedUsecase.create(
      database,
      createBranchDatabase(),
      allowAllPermissionGateway,
    ).execute({
      userForeignId: "user-1",
      branchForeignId: branch.id,
    });

    const output = await FindUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({
      userForeignId: database.items[0].userForeignId,
      branchForeignId: database.items[0].branchForeignId,
    });

    expect(output).toMatchObject({
      branch: { id: "branch-1", name: "Matriz" },
      isEnable: true,
    });
  });
});
