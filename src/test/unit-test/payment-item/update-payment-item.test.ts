import { describe, expect, it } from "vitest";
import { CreatePaymentItemUsecase as CreateSeedUsecase } from "@/usecases/payment-item-usecases/create-payment-item.usecase";
import { CreatePaymentItemUsecase as UpdateUsecase } from "@/usecases/payment-item-usecases/update-payment-item.usecase";
import { InMemoryPaymentItemDb } from "./in-memory-payment-item-db";

describe("update payment-item usecase test", () => {
  it("should update an existing payment-item", async () => {
    const database = InMemoryPaymentItemDb.create();
    await CreateSeedUsecase.create(database).execute({ orderForeignId: "order-1", paymentForeignId: "payment-1", paymentTypeForeignId: "pix", paymentDate: "2026-09-19", installmentPrice: 100, isPaid: "yes" });

    const output = await UpdateUsecase.create(database).execute({ id: database.items[0].id, orderForeignId: "order-1", paymentForeignId: "payment-1", paymentTypeForeignId: "pix", paymentDate: "2026-09-20", installmentPrice: 90, isPaid: "yes" });

    expect(output).toMatchObject({ installmentPrice: 90 });
  });
});
