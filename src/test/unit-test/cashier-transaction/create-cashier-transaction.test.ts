import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it, vi } from "vitest";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";
import { CreateCashierTransactionUsecase } from "@/usecases/cashier-transaction-usecases/create-cashier-transaction.usecase";
import { InMemoryCashierTransactionDb, openCashierSessionGateway } from "./in-memory-cashier-transaction-db";

describe("create cashier-transaction usecase test", () => {
  it("links a new transaction to the authenticated user's open session in the selected branch", async () => {
    const database = InMemoryCashierTransactionDb.create();
    const save = vi.spyOn(database, "save");
    const find = vi.fn(openCashierSessionGateway.findLastCashierByUsername);
    await CreateCashierTransactionUsecase.create(database, allowAllPermissionGateway, { findLastCashierByUsername: find })
      .execute({ instant: "2026-09-19", value: 10, transactionMethodForeignId: "method-1", branchForeignId: "branch-1" }, "maria");
    expect(find).toHaveBeenCalledWith("maria", "branch-1");
    expect(save).toHaveBeenCalledWith(database.items[0], "session-1");
  });

  it.each([null, { id: "closed", closeInstant: "2026-09-19" }])("rejects transactions when there is no open session: %s", async (session) => {
    const database = InMemoryCashierTransactionDb.create();
    const findLastCashierByUsername = vi.fn().mockResolvedValue(session);
    await expect(CreateCashierTransactionUsecase.create(database, allowAllPermissionGateway, { findLastCashierByUsername })
      .execute({ instant: "2026-09-19", value: 10, transactionMethodForeignId: "method-1", branchForeignId: "branch-1" }, "maria"))
      .rejects.toBeInstanceOf(IllegalOperationError);
    expect(database.items).toHaveLength(0);
  });
  it("should create a new cashier-transaction", async () => {
    const database = InMemoryCashierTransactionDb.create();
    const output = await CreateCashierTransactionUsecase.create(
      database,
      allowAllPermissionGateway,
      openCashierSessionGateway,
    ).execute({
      branchForeignId: "branch-1",
      instant: "2026-09-19T10:00:00Z",
      value: 100,
      transactionMethodForeignId: "method-1",
    });

    expect(output).toMatchObject({
      value: 100,
      transactionMethodForeignId: "method-1",
    });
    expect(database.items).toHaveLength(1);
  });

  it("should reject a transaction with negative value", async () => {
    const database = InMemoryCashierTransactionDb.create();

    await expect(
      CreateCashierTransactionUsecase.create(
        database,
        allowAllPermissionGateway,
      openCashierSessionGateway,
      ).execute({
      branchForeignId: "branch-1",
        instant: "2026-09-19T10:00:00Z",
        value: -1,
        transactionMethodForeignId: "method-1",
      }),
    ).rejects.toThrow();
  });
});
