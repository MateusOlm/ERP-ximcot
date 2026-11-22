import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreatePaymentTypeUsecase as CreateSeedUsecase } from "@/usecases/payment-method-usecases/create-method-type.usecase";
import { ListPaymentMethodUsecase as ListUsecase } from "@/usecases/payment-method-usecases/list-payment-method.usecase";
import { InMemoryPaymentMethodDb } from "./in-memory-payment-method-db";

describe("list payment-method usecase test", () => {
  it("should return a payment-method list", async () => {
    const database = InMemoryPaymentMethodDb.create();
    await CreateSeedUsecase.create(database, allowAllPermissionGateway).execute(
      { method: "PIX" },
    );

    const output = await ListUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute();

    expect(output.paymentMethods).toHaveLength(1);
    expect(output.paymentMethods[0]).toMatchObject({ method: "PIX" });
  });
});
