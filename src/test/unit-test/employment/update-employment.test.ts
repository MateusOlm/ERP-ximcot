import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateEmploymentUsecase as CreateSeedUsecase } from "@/usecases/employment-usecases/create-employment.usecase";
import { UpdateEmploymentUsecase as UpdateUsecase } from "@/usecases/employment-usecases/update-employment.usecase";
import { InMemoryEmploymentDb } from "./in-memory-employment-db";
import { branch, createBranchDatabase } from "./employment-test-fixture";

describe("update employment usecase test", () => {
  it("should update an existing employment", async () => {
    const database = InMemoryEmploymentDb.create();
    const branchDatabase = createBranchDatabase();
    await CreateSeedUsecase.create(
      database,
      branchDatabase,
      allowAllPermissionGateway,
    ).execute({
      userForeignId: "user-1",
      branchForeignId: branch.id,
    });

    const output = await UpdateUsecase.create(
      database,
      branchDatabase,
      allowAllPermissionGateway,
    ).execute({
      userForeignId: database.items[0].userForeignId,
      branchForeignId: database.items[0].branchForeignId,
      isEnable: false,
    });

    expect(output).toMatchObject({
      branch: { id: "branch-1", name: "Matriz" },
      isEnable: false,
    });
  });
});
