import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreatePaymentTypeUsecase as CreateSeedUsecase } from "@/usecases/payment-method-usecases/create-method-type.usecase";
import { CreatePaymentMethodUsecase as UpdateUsecase } from "@/usecases/payment-method-usecases/update-payment-method.usecase";
import { InMemoryPaymentMethodDb } from "./in-memory-payment-method-db";

describe("update payment-method usecase test", () => {
  it("should update an existing payment-method", async () => {
    const database = InMemoryPaymentMethodDb.create();
    await CreateSeedUsecase.create(database, allowAllPermissionGateway).execute(
      { method: "PIX" },
    );

    const output = await UpdateUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ id: database.items[0].id, method: "Credit card" });

    expect(output).toMatchObject({ method: "Credit card" });
  });
});
