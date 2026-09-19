import { describe, expect, it } from "vitest";
import { CreateCashierTransactionUsecase } from "@/usecases/cashier-transaction-usecases/create-cashier-transaction.usecase";
import { FindCashierTransactionByIdUsecase } from "@/usecases/cashier-transaction-usecases/find-cashier-transaction-by-id.usecase";
import { InMemoryCashierTransactionDb } from "./in-memory-cashier-transaction-db";

describe("find cashier-transaction usecase test", () => {
  it("should find a cashier-transaction", async () => {
    const database = InMemoryCashierTransactionDb.create();
    await CreateCashierTransactionUsecase.create(database).execute({ instant: "2026-09-19T10:00:00Z", value: 100, transactionMethodForeignId: "method-1" });

    const output = await FindCashierTransactionByIdUsecase.create(database).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ value: 100, transactionMethodForeignId: "method-1" });
  });
});
