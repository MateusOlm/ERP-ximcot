import { describe, expect, it } from "vitest";
import { CreatePaymentItemUsecase as CreateSeedUsecase } from "@/usecases/payment-item-usecases/create-payment-item.usecase";
import { FindPaymentItemByIdUsecase as FindUsecase } from "@/usecases/payment-item-usecases/find-payment-item-by-id.usecase";
import { InMemoryPaymentItemDb } from "./in-memory-payment-item-db";

describe("find payment-item usecase test", () => {
  it("should find a payment-item", async () => {
    const database = InMemoryPaymentItemDb.create();
    await CreateSeedUsecase.create(database).execute({ orderForeignId: "order-1", paymentForeignId: "payment-1", paymentTypeForeignId: "pix", paymentDate: "2026-09-19", installmentPrice: 100, isPaid: "yes" });

    const output = await FindUsecase.create(database).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ installmentPrice: 100, isPaid: "yes" });
  });
});
