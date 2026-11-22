import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateTransactionMethodUsecase as CreateSeedUsecase } from "@/usecases/transaction-method-usecases/create-transaction-method.usecase";
import { ListTransactionMethodUsecase as ListUsecase } from "@/usecases/transaction-method-usecases/list-transactions-method.usecase";
import { InMemoryTransactionMethodDb } from "./in-memory-transaction-method-db";

describe("list transaction-method usecase test", () => {
  it("should return a transaction-method list", async () => {
    const database = InMemoryTransactionMethodDb.create();
    await CreateSeedUsecase.create(database, allowAllPermissionGateway).execute(
      { name: "Sale", isIncome: true, isNegative: false },
    );

    const output = await ListUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute();

    expect(output.transactionMethods).toHaveLength(1);
    expect(output.transactionMethods[0]).toMatchObject({
      name: "Sale",
      isIncome: true,
      isNegative: false,
    });
  });
});
