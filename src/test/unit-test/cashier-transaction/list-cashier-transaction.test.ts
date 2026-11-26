import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateCashierTransactionUsecase } from "@/usecases/cashier-transaction-usecases/create-cashier-transaction.usecase";
import { ListCashierTransactionsUsecase } from "@/usecases/cashier-transaction-usecases/list-cashier-transaction.usecase";
import { InMemoryCashierTransactionDb, openCashierSessionGateway } from "./in-memory-cashier-transaction-db";

describe("list cashier-transaction usecase test", () => {
  it("should return a cashier-transaction list", async () => {
    const database = InMemoryCashierTransactionDb.create();
    await CreateCashierTransactionUsecase.create(
      database,
      allowAllPermissionGateway,
      openCashierSessionGateway,
    ).execute({
      branchForeignId: "branch-1",
      instant: "2026-09-19T10:00:00Z",
      value: 100,
      transactionMethodForeignId: "method-1",
    });

    const output = await ListCashierTransactionsUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute();

    expect(output.cashierTransactions).toHaveLength(1);
    expect(output.cashierTransactions[0]).toMatchObject({
      value: 100,
      transactionMethodForeignId: "method-1",
    });
  });
});
