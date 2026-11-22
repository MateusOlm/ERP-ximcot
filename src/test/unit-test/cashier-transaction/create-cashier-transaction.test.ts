import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateCashierTransactionUsecase } from "@/usecases/cashier-transaction-usecases/create-cashier-transaction.usecase";
import { InMemoryCashierTransactionDb } from "./in-memory-cashier-transaction-db";

describe("create cashier-transaction usecase test", () => {
  it("should create a new cashier-transaction", async () => {
    const database = InMemoryCashierTransactionDb.create();
    const output = await CreateCashierTransactionUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({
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
      ).execute({
        instant: "2026-09-19T10:00:00Z",
        value: -1,
        transactionMethodForeignId: "method-1",
      }),
    ).rejects.toThrow();
  });
});
