import { describe, expect, it } from "vitest";
import { CreateCashierSessionUsecase } from "@/usecases/cashier-session-usecases/create-cashier-session.usecase";
import { ListCashierSessionUsecase } from "@/usecases/cashier-session-usecases/list-cashier-session.usecase";
import { InMemoryCashierSessionDb } from "./in-memory-cashier-session-db";

describe("list cashier-session usecase test", () => {
  it("should return a cashier-session list", async () => {
    const database = InMemoryCashierSessionDb.create();
    await CreateCashierSessionUsecase.create(database).execute({ open: true });

    const output = await ListCashierSessionUsecase.create(database).execute();

    expect(output.cashierSessions).toHaveLength(1);
    expect(output.cashierSessions[0]).toMatchObject({ open: true });
  });
});
