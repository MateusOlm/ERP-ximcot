import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateBranchUsecase } from "@/usecases/branch-usecases/create-branch.usecase";
import { InMemoryBranchDb } from "./in-memory-branch-db";

describe("create branch usecase test", () => {
  it("should create a new branch", async () => {
    const database = InMemoryBranchDb.create();
    const output = await CreateBranchUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({
      name: "Matriz",
      branchOrder: "1",
      document: "11.000.000/0001-00",
      companyForeignId: "company-1",
    });

    expect(output).toMatchObject({ name: "Matriz", branchOrder: "1" });
    expect(database.items).toHaveLength(1);
  });
});
