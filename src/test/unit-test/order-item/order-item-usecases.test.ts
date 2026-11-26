import { DeleteOrderItemUsecase } from "@/usecases/order-item-usescases/delete-order-item.usecase";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { OrderItem } from "@/domain/entities/order-module/order-item/order-item";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { CreateOrderItemUsecase } from "@/usecases/order-item-usescases/create-order-item.usecase";
import { FindOrderItemByIdUsecase } from "@/usecases/order-item-usescases/find-order-item-by-id.usecase";
import { ListOrderItemUsecase } from "@/usecases/order-item-usescases/list-order-item.usecase";
import { UpdateOrderItemUsecase } from "@/usecases/order-item-usescases/update-order-item.usecase";
import { InMemoryOrderItemDb } from "./in-memory-order-item-db";

describe("order item use cases", () => {
  const product = {
    id: "product-1",
    code: "P001",
    description: "Product",
    manufactorCode: "M001",
    brand: null,
    observation: null,
    ncm: "12345678",
    isEnable: true,
    manufactor: {
      id: "manufactor-1",
      name: "ACME",
      document: "123",
      email: null,
      telephone: null,
    },
    tax: {
      id: "tax-1",
      aliquotaIcms: 18,
      aliquotaIpi: 5,
      productOrigin: "national",
      taxConfiguration: "standard",
    },
    productType: { id: "type-1", type: "finished", isSalable: true },
  } as any;
  const productGateway = { findByCode: async () => product } as any;
  const orderGateway = { findById: async () => ({ id: "order-1" }) } as any;
  const input = {
    orderForeignId: "order-1",
    sellingPrice: 120,
    discount: 10,
    quantity: 2,
    productCode: product.code,
    branchForeignId: "branch-1",
  };
  let database: InMemoryOrderItemDb;

  beforeEach(() => {
    database = InMemoryOrderItemDb.create();
  });

  it("creates an item for an existing order and product", async () => {
    const output = await CreateOrderItemUsecase.create(
      database,
      productGateway,
      orderGateway,
      allowAllPermissionGateway,
    ).execute(input);

    expect(output).toMatchObject({
      orderForeignId: "order-1",
      sellingPrice: 120,
      quantity: 2,
      product: { id: product.id },
    });
    expect(database.items).toHaveLength(1);
  });

  it("rejects creation when the product does not exist", async () => {
    await expect(
      CreateOrderItemUsecase.create(
        database,
        { findByCode: async () => undefined } as any,
        orderGateway,
        allowAllPermissionGateway,
      ).execute(input),
    ).rejects.toBeInstanceOf(ResourceNotFoundError);
  });

  it("finds and lists order items", async () => {
    const item = OrderItem.create("item-1", "order-1", 120, 10, 2, product);
    database = InMemoryOrderItemDb.create([item]);

    await expect(
      FindOrderItemByIdUsecase.create(
        database,
        productGateway,
        allowAllPermissionGateway,
      ).execute({ id: item.id }),
    ).resolves.toMatchObject({ id: item.id, product: { code: "P001" } });

    const listed = await ListOrderItemUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute();
    expect(listed.orderItems).toHaveLength(1);
    expect(listed.orderItems[0].id).toBe(item.id);
  });

  it("updates an existing order item", async () => {
    const item = OrderItem.create("item-1", "order-1", 120, 10, 2, product);
    database = InMemoryOrderItemDb.create([item]);

    const output = await UpdateOrderItemUsecase.create(
      database,
      productGateway,
      orderGateway,
      allowAllPermissionGateway,
    ).execute({ ...input, id: item.id, sellingPrice: 130, quantity: 3 });

    expect(output).toMatchObject({
      id: item.id,
      sellingPrice: 130,
      quantity: 3,
    });
    expect(database.items[0].sellingPrice).toBe(130);
  });

  it("deletes only the requested item and reports a repeated deletion as missing", async () => {
    const item = OrderItem.create("item-1", "order-1", 120, 10, 2, product);
    const otherItem = OrderItem.create("item-2", "order-1", 120, 10, 2, product);
    database = InMemoryOrderItemDb.create([item, otherItem]);
    const usecase = DeleteOrderItemUsecase.create(database, allowAllPermissionGateway);

    await expect(usecase.execute({ id: item.id }, "qa-user")).resolves.toBeUndefined();
    expect(await database.findById(item.id)).toBeUndefined();
    expect(database.items).toEqual([otherItem]);
    await expect(usecase.execute({ id: item.id }, "qa-user"))
      .rejects.toBeInstanceOf(ResourceNotFoundError);
  });

  it("rejects deletion of an unknown item", async () => {
    await expect(DeleteOrderItemUsecase.create(database, allowAllPermissionGateway)
      .execute({ id: "missing" })).rejects.toBeInstanceOf(ResourceNotFoundError);
  });

  it("checks DELETE permission before calling the gateway", async () => {
    const canAccessModule = vi.fn().mockResolvedValue(false);
    const permissionGateway = { ...allowAllPermissionGateway, canAccessModule };
    const deletion = vi.spyOn(database, "deleteOrderItem");

    await expect(DeleteOrderItemUsecase.create(database, permissionGateway)
      .execute({ id: "item-1" }, "qa-user")).rejects.toBeInstanceOf(PermissionDenied);
    expect(canAccessModule).toHaveBeenCalledWith("qa-user", OrderItem.moduleName, "DELETE");
    expect(deletion).not.toHaveBeenCalled();
  });

});
