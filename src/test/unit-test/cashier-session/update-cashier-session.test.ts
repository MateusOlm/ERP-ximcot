import { describe, expect, it } from "vitest";
import { CreateCashierSessionUsecase } from "@/usecases/cashier-session-usecases/create-cashier-session.usecase";
import { UpdateCashierSessionUsecase } from "@/usecases/cashier-session-usecases/update-cashier-session.usecase";
import { InMemoryCashierSessionDb } from "./in-memory-cashier-session-db";

describe("update cashier-session usecase test", () => {
  it("should update an existing cashier-session", async () => {
    const database = InMemoryCashierSessionDb.create();
    await CreateCashierSessionUsecase.create(database).execute({ open: true });

    const output = await UpdateCashierSessionUsecase.create(database).execute({ id: database.items[0].id, instant: "2026-09-19T12:00:00Z", open: false });

    expect(output).toMatchObject({ open: false });
  });
});
