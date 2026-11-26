import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateCashierTransactionUsecase } from "@/usecases/cashier-transaction-usecases/create-cashier-transaction.usecase";
import { UpdateCashierTransactionUsecase } from "@/usecases/cashier-transaction-usecases/update-cashier-transaction.usecase";
import { InMemoryCashierTransactionDb, openCashierSessionGateway } from "./in-memory-cashier-transaction-db";

describe("update cashier-transaction usecase test", () => {
  it("should update an existing cashier-transaction", async () => {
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

    const output = await UpdateCashierTransactionUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({
      id: database.items[0].id,
      instant: "2026-09-19T11:00:00Z",
      value: 80,
      transactionMethodForeignId: "method-1",
    });

    expect(output).toMatchObject({ value: 80 });
  });
});
