import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { Company } from "@/domain/entities/company-module/company/company";
import { Deposit } from "@/domain/entities/invoice-module/deposit/deposit";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { CreateDepositUsecase } from "@/usecases/deposit-usecases/create-deposit.usecase";
import { FindDepositByIdUsecase } from "@/usecases/deposit-usecases/find-deposit-by-id.usecase";
import { ListDepositUsecase } from "@/usecases/deposit-usecases/list-deposit.usecase";
import { UpdateDepositUsecase } from "@/usecases/deposit-usecases/update-deposit.usecase";
import { InMemoryDepositDb } from "./in-memory-deposit-db";

describe("deposit use cases", () => {
  const company = Company.create("company-1", "Ximcot", "12345678");
  const branch = Branch.create("branch-1", "Main", "1", company);
  const otherBranch = Branch.create("branch-2", "Other", "2", company);
  let database: InMemoryDepositDb;
  let branchGateway: any;

  beforeEach(() => {
    database = InMemoryDepositDb.create();
    branchGateway = { findById: vi.fn().mockResolvedValue(branch) };
  });

  it("creates a deposit for an existing branch", async () => {
    const output = await CreateDepositUsecase.create(
      database,
      branchGateway,
      allowAllPermissionGateway,
    ).execute({
      name: "Estoque principal",
      branchForeignId: branch.id,
    });

    expect(output).toMatchObject({ name: "Estoque principal" });
    expect(database.items[0].branch).toBe(branch);
  });

  it("rejects creation when the branch does not exist", async () => {
    branchGateway.findById.mockResolvedValue(undefined);

    await expect(
      CreateDepositUsecase.create(
        database,
        branchGateway,
        allowAllPermissionGateway,
      ).execute({
        name: "Estoque principal",
        branchForeignId: "missing",
      }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError);
  });

  it("finds, lists by branch and updates a deposit", async () => {
    const deposit = Deposit.create("deposit-1", "Estoque principal", branch);
    const ignored = Deposit.create("deposit-2", "Ignored", otherBranch);
    database = InMemoryDepositDb.create([deposit, ignored]);

    await expect(
      FindDepositByIdUsecase.create(
        database,
        allowAllPermissionGateway,
      ).execute({
        id: deposit.id,
        branchForeignId: branch.id,
      }),
    ).resolves.toEqual({ id: deposit.id, name: "Estoque principal" });

    const listed = await ListDepositUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({
      branchForeignId: branch.id,
    });
    expect(listed.deposits).toEqual([
      { id: deposit.id, name: "Estoque principal" },
    ]);

    const updated = await UpdateDepositUsecase.create(
      database,
      branchGateway,
      allowAllPermissionGateway,
    ).execute({
      id: deposit.id,
      name: "Estoque central",
      branchForeignId: branch.id,
    });
    expect(updated).toEqual({ id: deposit.id, name: "Estoque central" });
  });
});
