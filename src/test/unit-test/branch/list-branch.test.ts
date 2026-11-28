import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateBranchUsecase } from "@/usecases/branch-usecases/create-branch.usecase";
import { ListBranchUsecase } from "@/usecases/branch-usecases/list-branch.usecase";
import { InMemoryBranchDb } from "./in-memory-branch-db";

describe("list branch usecase test", () => {
  it("should return a branch list", async () => {
    const database = InMemoryBranchDb.create();
    await CreateBranchUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({
      name: "Matriz",
      branchOrder: "1",
      document: "11.000.000/0001-00",
      companyForeignId: "company-1",
    });

    const output = await ListBranchUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute();

    expect(output.branchs).toHaveLength(1);
    expect(output.branchs[0]).toMatchObject({
      name: "Matriz",
      branchOrder: "1",
    });
  });
});
