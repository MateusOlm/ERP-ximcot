import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateTransactionMethodUsecase as CreateSeedUsecase } from "@/usecases/transaction-method-usecases/create-transaction-method.usecase";
import { UpdateTransactionMethodUsecase as UpdateUsecase } from "@/usecases/transaction-method-usecases/update-transaction-method.usecase";
import { InMemoryTransactionMethodDb } from "./in-memory-transaction-method-db";

describe("update transaction-method usecase test", () => {
  it("should update an existing transaction-method", async () => {
    const database = InMemoryTransactionMethodDb.create();
    await CreateSeedUsecase.create(database, allowAllPermissionGateway).execute(
      { name: "Sale", isIncome: true, isNegative: false },
    );

    const output = await UpdateUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({
      id: database.items[0].id,
      name: "Refund",
      isIncome: false,
      isNegative: true,
    });

    expect(output).toMatchObject({
      name: "Refund",
      isIncome: false,
      isNegative: true,
    });
  });
});
