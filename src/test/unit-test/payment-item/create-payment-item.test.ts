import { describe, expect, it } from "vitest";
import { CreatePaymentItemUsecase } from "@/usecases/payment-item-usecases/create-payment-item.usecase";
import { InMemoryPaymentItemDb } from "./in-memory-payment-item-db";

describe("create payment-item usecase test", () => {
  it("should create a new payment-item", async () => {
    const database = InMemoryPaymentItemDb.create();
    const output = await CreatePaymentItemUsecase.create(database).execute({ orderForeignId: "order-1", paymentForeignId: "payment-1", paymentTypeForeignId: "pix", paymentDate: "2026-09-19", installmentPrice: 100, isPaid: "yes" });

    expect(output).toMatchObject({ installmentPrice: 100, isPaid: "yes" });
    expect(database.items).toHaveLength(1);
  });

  it("should reject a negative installment price", async () => {
    const database = InMemoryPaymentItemDb.create();

    await expect(
      CreatePaymentItemUsecase.create(database).execute({
        orderForeignId: "order-1",
        paymentForeignId: "payment-1",
        paymentTypeForeignId: "pix",
        paymentDate: "2026-09-19",
        installmentPrice: -1,
        isPaid: "yes",
      }),
    ).rejects.toThrow();
  });
});
