import { describe, expect, it } from "vitest";
import { CreatePaymentUsecase as CreateSeedUsecase } from "@/usecases/payment-usecases/create-payment.usecase";
import { FindPaymentByIdUsecase as FindUsecase } from "@/usecases/payment-usecases/find-payment-by-id.usecase";
import { InMemoryPaymentDb } from "./in-memory-payment-db";

describe("find payment usecase test", () => {
  it("should find a payment", async () => {
    const database = InMemoryPaymentDb.create();
    await CreateSeedUsecase.create(database).execute({ instant: "2026-09-19T10:00:00Z", totalValue: 200, bankAccountForeignId: "bank-1" });

    const output = await FindUsecase.create(database).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ totalValue: 200 });
  });
});
