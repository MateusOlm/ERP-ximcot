import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { CashierSession } from "@/domain/entities/cashier-module/cashier-session/cashier-session";
import { Company } from "@/domain/entities/company-module/company/company";
import { User } from "@/domain/entities/access-module/user/user";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { CreateCashierSessionUsecase } from "@/usecases/cashier-session-usecases/create-cashier-session.usecase";
import { FindCashierSessionByIdUsecase } from "@/usecases/cashier-session-usecases/find-cashier-session-by-id.usecase";
import { FindLastCashierSessionByUserForeignIdUsecase } from "@/usecases/cashier-session-usecases/find-last-cashier-session-by-user-fk.usecase";
import { ListCashierSessionUsecase } from "@/usecases/cashier-session-usecases/list-cashier-session.usecase";
import { UpdateCashierSessionUsecase } from "@/usecases/cashier-session-usecases/update-cashier-session.usecase";
import { CashierTransaction } from "@/domain/entities/cashier-module/cashier-transaction/cashier-transaction";
import { TransactionMethod } from "@/domain/entities/cashier-module/transaction-method/transaction-method";
import { InMemoryCashierSessionDb } from "./in-memory-cashier-session-db";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";

describe("cashier session use cases", () => {
  const company = Company.create("company-1", "Ximcot", "12345678");
  const branch = Branch.create("branch-1", "Main", "1", company);
  const otherBranch = Branch.create("branch-2", "Other", "2", company);
  const user = User.create(
    "user-1",
    "maria",
    "123",
    "maria@test.dev",
    "81999999999",
    "secret",
    [],
    [],
  );
  let database: InMemoryCashierSessionDb;
  let branchGateway: any;
  let userGateway: any;

  beforeEach(() => {
    database = InMemoryCashierSessionDb.create();
    branchGateway = { findById: vi.fn().mockResolvedValue(branch) };
    userGateway = { findByUsername: vi.fn().mockResolvedValue(user) };
  });

  it("opens a session after the previous one was closed", async () => {
    database = InMemoryCashierSessionDb.create([
      CashierSession.create(
        "old",
        "2026-01-01",
        "2026-01-02",
        0,
        [],
        [],
        branch,
        user,
      ),
    ]);

    const output = await CreateCashierSessionUsecase.create(
      database,
      userGateway,
      branchGateway,
      allowAllPermissionGateway,
    ).execute({
      money: 100,
      branchForeignId: branch.id,
      username: user.username,
    });

    expect(output).toMatchObject({ closeInstant: null, money: 100 });
    expect(database.items).toHaveLength(2);
  });

  it("does not open a second concurrent session for the same user", async () => {
    database = InMemoryCashierSessionDb.create([
      CashierSession.create(
        "open",
        "2026-01-01",
        null,
        100,
        [],
        [],
        branch,
        user,
      ),
    ]);

    await expect(
      CreateCashierSessionUsecase.create(
        database,
        userGateway,
        branchGateway,
        allowAllPermissionGateway,
      ).execute({
        money: 100,
        branchForeignId: branch.id,
        username: user.username,
      }),
    ).rejects.toBeInstanceOf(ResourceAlreadyExistError);
  });

  it("finds the selected and the latest user session", async () => {
    const payment = {
      id: "payment-1",
      totalValue: 250,
      invoiceForeignId: "invoice-1",
    } as any;
    const transactionType = TransactionMethod.create(
      "transaction-type-1",
      "Suprimento",
      true,
      false,
    );
    const cashierTransaction = CashierTransaction.create(
      "cashier-transaction-1",
      "2026-01-01T10:00:00-03:00",
      50,
      transactionType,
    );
    const session = CashierSession.create(
      "session-1",
      "2026-01-01",
      "2026-01-02",
      100,
      [payment],
      [cashierTransaction],
      branch,
      user,
    );
    database = InMemoryCashierSessionDb.create([session]);

    await expect(
      FindCashierSessionByIdUsecase.create(
        database,
        userGateway,
        allowAllPermissionGateway,
      ).execute({
        id: session.id,
        branchForeignId: branch.id,
        username: user.username,
      }),
    ).resolves.toMatchObject({ id: session.id, money: 100 });

    const selected = await FindCashierSessionByIdUsecase.create(
      database,
      userGateway,
      allowAllPermissionGateway,
    ).execute({
      id: session.id,
      branchForeignId: branch.id,
      username: user.username,
    });
    expect(selected).toEqual({
      id: session.id,
      openInstant: "2026-01-01T00:00:00.000Z",
      closeInstant: "2026-01-02T00:00:00.000Z",
      money: 100,
      payments: [
        {
          id: payment.id,
          totalValue: payment.totalValue,
          invoiceForeignId: payment.invoiceForeignId,
        },
      ],
      cashierTransactions: [
        {
          id: cashierTransaction.id,
          instant: cashierTransaction.instant,
          value: cashierTransaction.value,
          transactionType: {
            id: transactionType.id,
            name: transactionType.name,
            isIncome: transactionType.isIncome,
            isNegative: transactionType.isNegative,
          },
        },
      ],
      user: { id: user.id, username: user.username },
    });

    await expect(
      FindLastCashierSessionByUserForeignIdUsecase.create(
        database,
        userGateway,
        allowAllPermissionGateway,
      ).execute({
        username: user.username,
        branchForeignId: branch.id,
      }),
    ).resolves.toMatchObject({ id: session.id, closeInstant: "2026-01-02T00:00:00.000Z" });
  });

  it("lists only sessions from the selected branch", async () => {
    database = InMemoryCashierSessionDb.create([
      CashierSession.create(
        "session-1",
        "2026-01-01",
        null,
        100,
        [],
        [],
        branch,
        user,
      ),
      CashierSession.create(
        "session-2",
        "2026-01-01",
        null,
        200,
        [],
        [],
        otherBranch,
        user,
      ),
    ]);

    const output = await ListCashierSessionUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({
      branchForeignId: branch.id,
    });
    expect(output.cashierSessions).toHaveLength(1);
    expect(output.cashierSessions[0]).toEqual({
      id: "session-1",
      openInstant: "2026-01-01T00:00:00.000Z",
      closeInstant: null,
      money: 100,
      user: { id: user.id, username: user.username },
    });
  });

  it("closes an existing session", async () => {
    const session = CashierSession.create(
      "session-1",
      "2026-01-01",
      null,
      100,
      [],
      [],
      branch,
      user,
    );
    database = InMemoryCashierSessionDb.create([session]);

    const output = await UpdateCashierSessionUsecase.create(
      database,
      userGateway,
      branchGateway,
      allowAllPermissionGateway,
    ).execute({
      id: session.id,
      openInstant: session.openInstant,
      closeInstant: "2026-01-02T00:00:00.000Z",
      money: 150,
      username: user.username,
      branchForeignId: branch.id,
    });

    expect(output).toMatchObject({
      id: session.id,
      closeInstant: "2026-01-02T00:00:00.000Z",
      money: 150,
    });
  });

  it("reads the selected user's session without changing its owner, within the branch", async () => {
    const owner = User.create("user-2", "joao", "456", "joao@test.dev", "81999999998", "secret", [], []);
    const selected = CashierSession.create("selected", "2026-01-01", null, 200, [], [], branch, owner);
    database = InMemoryCashierSessionDb.create([selected]);
    const usecase = FindCashierSessionByIdUsecase.create(database, userGateway, allowAllPermissionGateway);
    await expect(usecase.execute({ id: selected.id, branchForeignId: branch.id, username: user.username }))
      .resolves.toMatchObject({ id: selected.id, user: { username: owner.username } });
    await expect(usecase.execute({ id: selected.id, branchForeignId: otherBranch.id, username: user.username }))
      .rejects.toBeInstanceOf(ResourceNotFoundError);
    await expect(UpdateCashierSessionUsecase.create(database, userGateway, branchGateway, allowAllPermissionGateway)
      .execute({ id: selected.id, branchForeignId: branch.id, username: user.username, openInstant: selected.openInstant, closeInstant: null, money: 300 }))
      .rejects.toBeInstanceOf(ResourceNotFoundError);
  });

  it("requires cashier read permission before consulting a selected session", async () => {
    const gateway = { ...allowAllPermissionGateway, canAccessModule: vi.fn().mockResolvedValue(false) };
    const find = vi.spyOn(database, "findById");
    await expect(FindCashierSessionByIdUsecase.create(database, userGateway, gateway)
      .execute({ id: "selected", branchForeignId: branch.id, username: user.username }, user.username))
      .rejects.toBeInstanceOf(PermissionDenied);
    expect(find).not.toHaveBeenCalled();
  });
});
