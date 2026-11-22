import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateTransactionMethodUsecase as CreateSeedUsecase } from "@/usecases/transaction-method-usecases/create-transaction-method.usecase";
import { FindTransactionMethodByIdUsecase as FindUsecase } from "@/usecases/transaction-method-usecases/find-transaction-method-by-id.usecase";
import { InMemoryTransactionMethodDb } from "./in-memory-transaction-method-db";

describe("find transaction-method usecase test", () => {
  it("should find a transaction-method", async () => {
    const database = InMemoryTransactionMethodDb.create();
    await CreateSeedUsecase.create(database, allowAllPermissionGateway).execute(
      { name: "Sale", isIncome: true, isNegative: false },
    );

    const output = await FindUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ id: database.items[0].id });

    expect(output).toMatchObject({
      name: "Sale",
      isIncome: true,
      isNegative: false,
    });
  });
});
