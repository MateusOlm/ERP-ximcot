import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { BankAccount } from "@/domain/entities/cashier-module/bank-account/bank-account";
import { cashierModuleName } from "@/domain/entities/cashier-module/module-name";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { Company } from "@/domain/entities/company-module/company/company";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { CreateBankAccountUsecase } from "@/usecases/bank-account-usecases/create-bank-account.usecase";
import { FindBankAccountByIdUsecase } from "@/usecases/bank-account-usecases/find-bank-account-by-id.usecase";
import { ListBankAccountUsecase } from "@/usecases/bank-account-usecases/list-bank-account.usecase";
import { UpdateBankAccountUsecase } from "@/usecases/bank-account-usecases/update-bank-account.usecase";
import { InMemoryBankAccountDb } from "./in-memory-bank-account-db";

describe("bank account use cases", () => {
  const company = Company.create("company-1", "Ximcot", "12345678");
  const branch = Branch.create("branch-1", "Main", "1", company);
  const otherBranch = Branch.create("branch-2", "Other", "2", company);
  let database: InMemoryBankAccountDb;
  let branchGateway: any;

  beforeEach(() => {
    database = InMemoryBankAccountDb.create();
    branchGateway = { findById: vi.fn().mockResolvedValue(branch) };
  });

  it("belongs to the cashier module", () => {
    expect(BankAccount.moduleName).toBe(cashierModuleName);
  });

  it("creates an account for an existing branch", async () => {
    const output = await CreateBankAccountUsecase.create(
      database,
      branchGateway,
      allowAllPermissionGateway,
    ).execute({
      bank: "Banco do Brasil",
      branchForeignId: branch.id,
    });

    expect(output).toMatchObject({ bank: "Banco do Brasil" });
    expect(database.items).toHaveLength(1);
    expect(database.items[0].branch).toBe(branch);
  });

  it("rejects creation when the branch does not exist", async () => {
    branchGateway.findById.mockResolvedValue(undefined);

    await expect(
      CreateBankAccountUsecase.create(
        database,
        branchGateway,
        allowAllPermissionGateway,
      ).execute({
        bank: "Banco do Brasil",
        branchForeignId: "missing",
      }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError);
    expect(database.items).toHaveLength(0);
  });

  it("finds, lists by branch and updates an account", async () => {
    const account = BankAccount.create("account-1", "Banco do Brasil", branch);
    const ignored = BankAccount.create("account-2", "Ignored", otherBranch);
    database = InMemoryBankAccountDb.create([account, ignored]);

    await expect(
      FindBankAccountByIdUsecase.create(
        database,
        allowAllPermissionGateway,
      ).execute({
        id: account.id,
        branchForeignId: branch.id,
      }),
    ).resolves.toEqual({ id: account.id, bank: "Banco do Brasil" });

    const listed = await ListBankAccountUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({
      branchForeignId: branch.id,
    });
    expect(listed.bankAccounts).toEqual([
      { id: account.id, bank: "Banco do Brasil" },
    ]);

    const updated = await UpdateBankAccountUsecase.create(
      database,
      branchGateway,
      allowAllPermissionGateway,
    ).execute({ id: account.id, bank: "Caixa", branchForeignId: branch.id });
    expect(updated).toEqual({ id: account.id, bank: "Caixa" });
    expect(database.items.find((item) => item.id === account.id)?.bank).toBe(
      "Caixa",
    );
  });
});
