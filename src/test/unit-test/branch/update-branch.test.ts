import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateBranchUsecase } from "@/usecases/branch-usecases/create-branch.usecase";
import { UpdateBranchUsecase } from "@/usecases/branch-usecases/update-branch.usecase";
import { InMemoryBranchDb } from "./in-memory-branch-db";

describe("update branch usecase test", () => {
  it("should update an existing branch", async () => {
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

    const output = await UpdateBranchUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({
      id: database.items[0].id,
      name: "Filial",
      branchOrder: "2",
      document: "11.000.000/0002-00",
      companyForeignId: "company-1",
    });

    expect(output).toMatchObject({ name: "Filial", branchOrder: "2" });
  });
});
