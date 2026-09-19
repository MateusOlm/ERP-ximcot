import { describe, expect, it } from "vitest";
import { CreatePaymentUsecase } from "@/usecases/payment-usecases/create-payment.usecase";
import { InMemoryPaymentDb } from "./in-memory-payment-db";

describe("create payment usecase test", () => {
  it("should create a new payment", async () => {
    const database = InMemoryPaymentDb.create();
    const output = await CreatePaymentUsecase.create(database).execute({ instant: "2026-09-19T10:00:00Z", totalValue: 200, bankAccountForeignId: "bank-1" });

    expect(output).toMatchObject({ totalValue: 200 });
    expect(database.items).toHaveLength(1);
  });

  it("should reject a negative total value", async () => {
    const database = InMemoryPaymentDb.create();

    await expect(
      CreatePaymentUsecase.create(database).execute({
        instant: "2026-09-19T10:00:00Z",
        totalValue: -1,
        bankAccountForeignId: "bank-1",
      }),
    ).rejects.toThrow();
  });
});
