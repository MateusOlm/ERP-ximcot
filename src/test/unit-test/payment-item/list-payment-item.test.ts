import { describe, expect, it } from "vitest";
import { CreatePaymentItemUsecase as CreateSeedUsecase } from "@/usecases/payment-item-usecases/create-payment-item.usecase";
import { ListPaymentItemUsecase as ListUsecase } from "@/usecases/payment-item-usecases/list-payment-item.usecase";
import { InMemoryPaymentItemDb } from "./in-memory-payment-item-db";

describe("list payment-item usecase test", () => {
  it("should return a payment-item list", async () => {
    const database = InMemoryPaymentItemDb.create();
    await CreateSeedUsecase.create(database).execute({ orderForeignId: "order-1", paymentForeignId: "payment-1", paymentTypeForeignId: "pix", paymentDate: "2026-09-19", installmentPrice: 100, isPaid: "yes" });

    const output = await ListUsecase.create(database).execute();

    expect(output.paymentItems).toHaveLength(1);
    expect(output.paymentItems[0]).toMatchObject({ installmentPrice: 100, isPaid: "yes" });
  });
});
