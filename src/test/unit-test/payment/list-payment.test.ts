import { describe, expect, it } from "vitest";
import { CreatePaymentUsecase as CreateSeedUsecase } from "@/usecases/payment-usecases/create-payment.usecase";
import { ListPaymentUsecase as ListUsecase } from "@/usecases/payment-usecases/list-payment.usecase";
import { InMemoryPaymentDb } from "./in-memory-payment-db";

describe("list payment usecase test", () => {
  it("should return a payment list", async () => {
    const database = InMemoryPaymentDb.create();
    await CreateSeedUsecase.create(database).execute({ instant: "2026-09-19T10:00:00Z", totalValue: 200, bankAccountForeignId: "bank-1" });

    const output = await ListUsecase.create(database).execute();

    expect(output.payments).toHaveLength(1);
    expect(output.payments[0]).toMatchObject({ totalValue: 200 });
  });
});
