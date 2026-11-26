import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateCashierTransactionUsecase } from "@/usecases/cashier-transaction-usecases/create-cashier-transaction.usecase";
import { FindCashierTransactionByIdUsecase } from "@/usecases/cashier-transaction-usecases/find-cashier-transaction-by-id.usecase";
import { InMemoryCashierTransactionDb, openCashierSessionGateway } from "./in-memory-cashier-transaction-db";

describe("find cashier-transaction usecase test", () => {
  it("should find a cashier-transaction", async () => {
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

    const output = await FindCashierTransactionByIdUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ id: database.items[0].id });

    expect(output).toMatchObject({
      value: 100,
      transactionMethodForeignId: "method-1",
    });
  });
});
