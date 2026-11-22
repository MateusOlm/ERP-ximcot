import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreatePaymentTypeUsecase } from "@/usecases/payment-method-usecases/create-method-type.usecase";
import { InMemoryPaymentMethodDb } from "./in-memory-payment-method-db";

describe("create payment-method usecase test", () => {
  it("should create a new payment-method", async () => {
    const database = InMemoryPaymentMethodDb.create();
    const output = await CreatePaymentTypeUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ method: "PIX" });

    expect(output).toMatchObject({ method: "PIX" });
    expect(database.items).toHaveLength(1);
  });
});
