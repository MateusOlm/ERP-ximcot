import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateTransactionMethodUsecase } from "@/usecases/transaction-method-usecases/create-transaction-method.usecase";
import { InMemoryTransactionMethodDb } from "./in-memory-transaction-method-db";

describe("create transaction-method usecase test", () => {
  it("should create a new transaction-method", async () => {
    const database = InMemoryTransactionMethodDb.create();
    const output = await CreateTransactionMethodUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ name: "Sale", isIncome: true, isNegative: false });

    expect(output).toMatchObject({
      name: "Sale",
      isIncome: true,
      isNegative: false,
    });
    expect(database.items).toHaveLength(1);
  });
});
