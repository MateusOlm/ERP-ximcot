import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateEmploymentUsecase as CreateSeedUsecase } from "@/usecases/employment-usecases/create-employment.usecase";
import { ListEmploymentUsecase as ListUsecase } from "@/usecases/employment-usecases/list-employment.usecase";
import { InMemoryEmploymentDb } from "./in-memory-employment-db";
import { branch, createBranchDatabase } from "./employment-test-fixture";

describe("list employment usecase test", () => {
  it("should return a employment list", async () => {
    const database = InMemoryEmploymentDb.create();
    await CreateSeedUsecase.create(
      database,
      createBranchDatabase(),
      allowAllPermissionGateway,
    ).execute({
      userForeignId: "user-1",
      branchForeignId: branch.id,
    });

    const output = await ListUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ username: "user-1" });

    expect(output.employments).toHaveLength(1);
    expect(output.employments[0]).toMatchObject({
      branch: { id: "branch-1", name: "Matriz" },
      isEnable: true,
    });
  });
});
