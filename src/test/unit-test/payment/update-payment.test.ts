import { describe, expect, it } from "vitest";
import { CreatePaymentUsecase as CreateSeedUsecase } from "@/usecases/payment-usecases/create-payment.usecase";
import { CreatePaymentUsecase as UpdateUsecase } from "@/usecases/payment-usecases/update-payment.usecase";
import { InMemoryPaymentDb } from "./in-memory-payment-db";

describe("update payment usecase test", () => {
  it("should update an existing payment", async () => {
    const database = InMemoryPaymentDb.create();
    await CreateSeedUsecase.create(database).execute({ instant: "2026-09-19T10:00:00Z", totalValue: 200, bankAccountForeignId: "bank-1" });

    const output = await UpdateUsecase.create(database).execute({ id: database.items[0].id, instant: "2026-09-19T11:00:00Z", totalValue: 180, bankAccountForeignId: "bank-1" });

    expect(output).toMatchObject({ totalValue: 180 });
  });
});
