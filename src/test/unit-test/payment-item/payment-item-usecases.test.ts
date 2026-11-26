import { DeletePaymentItemUsecase } from "@/usecases/payment-item-usecases/delete-payment-item.usecase";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { beforeEach, describe, expect, it, vi } from "vitest";
import PaymentItem from "@/domain/entities/cashier-module/payment-item/payment-item";
import { PaymentMethod } from "@/domain/entities/cashier-module/payment-method/payment-method";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { CreatePaymentItemUsecase } from "@/usecases/payment-item-usecases/create-payment-item.usecase";
import { FindPaymentItemByIdUsecase } from "@/usecases/payment-item-usecases/find-payment-item-by-id.usecase";
import { ListPaymentItemUsecase } from "@/usecases/payment-item-usecases/list-payment-item.usecase";
import { UpdatePaymentItemUsecase } from "@/usecases/payment-item-usecases/update-payment-item.usecase";
import { InMemoryPaymentItemDb } from "./in-memory-payment-item-db";

describe("payment item use cases", () => {
  const paymentMethod = PaymentMethod.create("method-1", "pix");
  const methodGateway = { findById: async () => paymentMethod } as any;
  const input = {
    paymentForeignId: "payment-1",
    paymentMethodForeignId: paymentMethod.id,
    paymentDate: "2026-09-19",
    installmentPrice: 100,
    isPaid: "Y",
  };
  let database: InMemoryPaymentItemDb;

  beforeEach(() => {
    database = InMemoryPaymentItemDb.create();
  });

  it("creates a payment item with its method", async () => {
    const output = await CreatePaymentItemUsecase.create(
      database,
      methodGateway,
      allowAllPermissionGateway,
    ).execute(input);

    expect(output).toMatchObject({
      paymentForeignId: "payment-1",
      installmentPrice: 100,
      paymentMethod: { id: paymentMethod.id, method: "pix" },
    });
    expect(database.items).toHaveLength(1);
  });

  it("rejects creation for an unknown payment method", async () => {
    await expect(
      CreatePaymentItemUsecase.create(
        database,
        { findById: async () => undefined } as any,
        allowAllPermissionGateway,
      ).execute(input),
    ).rejects.toBeInstanceOf(ResourceNotFoundError);
  });

  it("finds and lists payment items", async () => {
    const item = PaymentItem.create(
      "item-1",
      "payment-1",
      "2026-09-19",
      100,
      "Y",
      paymentMethod,
    );
    database = InMemoryPaymentItemDb.create([item]);

    await expect(
      FindPaymentItemByIdUsecase.create(
        database,
        allowAllPermissionGateway,
      ).execute({ id: item.id }),
    ).resolves.toMatchObject({ id: item.id, paymentMethod: { method: "pix" } });

    const listed = await ListPaymentItemUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute();
    expect(listed.paymentItems).toHaveLength(1);
  });

  it("updates an existing payment item", async () => {
    const item = PaymentItem.create(
      "item-1",
      "payment-1",
      "2026-09-19",
      100,
      "N",
      paymentMethod,
    );
    database = InMemoryPaymentItemDb.create([item]);

    const output = await UpdatePaymentItemUsecase.create(
      database,
      methodGateway,
      allowAllPermissionGateway,
    ).execute({
      ...input,
      id: item.id,
      installmentPrice: 120,
    });

    expect(output).toMatchObject({
      id: item.id,
      installmentPrice: 120,
      isPaid: "Y",
    });
    expect(database.items[0].installmentPrice).toBe(120);
  });

  it("deletes only the requested item and reports a repeated deletion as missing", async () => {
    const item = PaymentItem.create("item-1", "payment-1", "2026-09-19", 100, "Y", paymentMethod);
    const otherItem = PaymentItem.create("item-2", "payment-1", "2026-09-19", 100, "Y", paymentMethod);
    database = InMemoryPaymentItemDb.create([item, otherItem]);
    const usecase = DeletePaymentItemUsecase.create(database, allowAllPermissionGateway);

    await expect(usecase.execute({ id: item.id }, "qa-user")).resolves.toBeUndefined();
    expect(await database.findById(item.id)).toBeUndefined();
    expect(database.items).toEqual([otherItem]);
    await expect(usecase.execute({ id: item.id }, "qa-user"))
      .rejects.toBeInstanceOf(ResourceNotFoundError);
  });

  it("rejects deletion of an unknown item", async () => {
    await expect(DeletePaymentItemUsecase.create(database, allowAllPermissionGateway)
      .execute({ id: "missing" })).rejects.toBeInstanceOf(ResourceNotFoundError);
  });

  it("checks DELETE permission before calling the gateway", async () => {
    const canAccessModule = vi.fn().mockResolvedValue(false);
    const permissionGateway = { ...allowAllPermissionGateway, canAccessModule };
    const deletion = vi.spyOn(database, "deletePayment");

    await expect(DeletePaymentItemUsecase.create(database, permissionGateway)
      .execute({ id: "item-1" }, "qa-user")).rejects.toBeInstanceOf(PermissionDenied);
    expect(canAccessModule).toHaveBeenCalledWith("qa-user", PaymentItem.moduleName, "DELETE");
    expect(deletion).not.toHaveBeenCalled();
  });

});
