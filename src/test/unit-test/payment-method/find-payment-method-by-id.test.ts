import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreatePaymentTypeUsecase as CreateSeedUsecase } from "@/usecases/payment-method-usecases/create-method-type.usecase";
import { FindPaymentMethodByIdUsecase as FindUsecase } from "@/usecases/payment-method-usecases/find-payment-method-by-id.usecase";
import { InMemoryPaymentMethodDb } from "./in-memory-payment-method-db";

describe("find payment-method usecase test", () => {
  it("should find a payment-method", async () => {
    const database = InMemoryPaymentMethodDb.create();
    await CreateSeedUsecase.create(database, allowAllPermissionGateway).execute(
      { method: "PIX" },
    );

    const output = await FindUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ method: "PIX" });
  });
});
