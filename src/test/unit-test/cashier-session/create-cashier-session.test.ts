import { describe, expect, it } from "vitest";
import { CreateCashierSessionUsecase } from "@/usecases/cashier-session-usecases/create-cashier-session.usecase";
import { InMemoryCashierSessionDb } from "./in-memory-cashier-session-db";

describe("create cashier-session usecase test", () => {
  it("should create a new cashier-session", async () => {
    const database = InMemoryCashierSessionDb.create();
    const output = await CreateCashierSessionUsecase.create(database).execute({ open: true });

    expect(output).toMatchObject({ open: true });
    expect(database.items).toHaveLength(1);
  });
});
