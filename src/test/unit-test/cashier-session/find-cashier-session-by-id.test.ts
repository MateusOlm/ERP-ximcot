import { describe, expect, it } from "vitest";
import { CreateCashierSessionUsecase } from "@/usecases/cashier-session-usecases/create-cashier-session.usecase";
import { FindCashierSessionByIdUsecase } from "@/usecases/cashier-session-usecases/find-cashier-session-by-id.usecase";
import { InMemoryCashierSessionDb } from "./in-memory-cashier-session-db";

describe("find cashier-session usecase test", () => {
  it("should find a cashier-session", async () => {
    const database = InMemoryCashierSessionDb.create();
    await CreateCashierSessionUsecase.create(database).execute({ open: true });

    const output = await FindCashierSessionByIdUsecase.create(database).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ open: true });
  });
});
