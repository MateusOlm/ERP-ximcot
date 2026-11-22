import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateEmploymentUsecase } from "@/usecases/employment-usecases/create-employment.usecase";
import { InMemoryEmploymentDb } from "./in-memory-employment-db";
import { branch, createBranchDatabase } from "./employment-test-fixture";

describe("create employment usecase test", () => {
  it("should create a new employment", async () => {
    const database = InMemoryEmploymentDb.create();
    const output = await CreateEmploymentUsecase.create(
      database,
      createBranchDatabase(),
      allowAllPermissionGateway,
    ).execute({ userForeignId: "user-1", branchForeignId: branch.id });

    expect(output).toMatchObject({
      branch: { id: "branch-1", name: "Matriz" },
      isEnable: true,
    });
    expect(database.items).toHaveLength(1);
  });
});
