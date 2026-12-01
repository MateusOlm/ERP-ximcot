import { ListOrderWithoutInvoiceUsecase } from "@/usecases/order-usecases/list-order-without-invoice.usecase";
import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { beforeEach, describe, expect, it } from "vitest";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { Company } from "@/domain/entities/company-module/company/company";
import { Order } from "@/domain/entities/order-module/order/order";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { CreateOrderUsecase } from "@/usecases/order-usecases/create-order.usecase";
import { FindOrderByIdUsecase } from "@/usecases/order-usecases/find-order-by-id.usecase";
import { ListOrderUsecase } from "@/usecases/order-usecases/list-order.usecase";
import { UpdateOrderUsecase } from "@/usecases/order-usecases/update-order.usecase";
import { InMemoryOrderDb } from "./in-memory-order-db";

describe("order use cases", () => {
  const company = Company.create("company-1", "Ximcot", "12345678");
  const branch = Branch.create("branch-1", "Main", "1", company);
  const otherBranch = Branch.create("branch-2", "Other", "2", company);
  const seller = { id: "seller-1", name: "Seller", telephone: null } as any;
  const client = {
    id: "client-1",
    name: "Client",
    companyName: "Client Ltd",
    document: "123",
    email: null,
    telephone: null,
    cepCode: "50000000",
    street: "Street",
    homeNumber: "10",
    state: "PE",
    city: "Recife",
    neighborhood: "Center",
    addressComplementInfo: null,
    additionalAddressInfo: null,
  } as any;
  const operation = { id: "operation-1", name: "Sale" } as any;
  const deposit = { id: "deposit-1", name: "Main deposit", branch } as any;
  const gateways = {
    seller: { findById: async () => seller },
    client: { findById: async () => client },
    operation: { findById: async () => operation },
    deposit: { findById: async () => deposit },
    branch: { findById: async () => branch },
  } as any;
  let database: InMemoryOrderDb;

  beforeEach(() => {
    database = InMemoryOrderDb.create();
  });

  it("lists only uninvoiced orders in the authenticated branch", async () => {
    database = InMemoryOrderDb.create([
      Order.create(
        "pending",
        1,
        null,
        seller,
        client,
        operation,
        [],
        deposit,
        branch,
      ),
      Order.create(
        "billed",
        2,
        "invoice-1",
        seller,
        client,
        operation,
        [],
        deposit,
        branch,
      ),
      Order.create(
        "other",
        1,
        null,
        seller,
        client,
        operation,
        [],
        deposit,
        otherBranch,
      ),
    ]);
    const output = await ListOrderWithoutInvoiceUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ branchForeignId: branch.id }, "qa-user");
    expect(output.orders).toEqual([
      {
        id: "pending",
        orderNumber: 1,
        invoiceForeignId: null,
        seller: { id: seller.id, name: seller.name },
        client: { id: client.id, name: client.name },
        operation: { id: operation.id, name: operation.name },
        orderItems: [],
      },
    ]);
    await expect(
      ListOrderWithoutInvoiceUsecase.create(database, {
        ...allowAllPermissionGateway,
        canAccessModule: async () => false,
      }).execute({ branchForeignId: branch.id }, "denied"),
    ).rejects.toBeInstanceOf(PermissionDenied);
  });

  it("creates an order with the next branch sequence number", async () => {
    database = InMemoryOrderDb.create([
      Order.create(
        "old",
        7,
        null,
        seller,
        client,
        operation,
        [],
        deposit,
        branch,
      ),
    ]);

    const output = await CreateOrderUsecase.create(
      database,
      gateways.seller,
      gateways.client,
      gateways.operation,
      gateways.deposit,
      gateways.branch,
      allowAllPermissionGateway,
    ).execute({
      sellerForeignId: seller.id,
      clientForeignId: client.id,
      operationForeignId: operation.id,
      depositForeignId: deposit.id,
      branchForeignId: branch.id,
    });

    expect(output).toMatchObject({
      orderNumber: 8,
      seller: { id: seller.id },
      client: { id: client.id },
    });
    expect(database.items).toHaveLength(2);
  });

  it("rejects creation when a required partner is missing", async () => {
    await expect(
      CreateOrderUsecase.create(
        database,
        { findById: async () => undefined } as any,
        gateways.client,
        gateways.operation,
        gateways.deposit,
        gateways.branch,
        allowAllPermissionGateway,
      ).execute({
        sellerForeignId: "missing",
        clientForeignId: client.id,
        operationForeignId: operation.id,
        depositForeignId: deposit.id,
        branchForeignId: branch.id,
      }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError);
  });

  it("rejects creation when the authenticated user has no order permission", async () => {
    await expect(
      CreateOrderUsecase.create(
        database,
        gateways.seller,
        gateways.client,
        gateways.operation,
        gateways.deposit,
        gateways.branch,
        { canAccessModule: async () => false } as any,
      ).execute(
        {
          sellerForeignId: seller.id,
          clientForeignId: client.id,
          operationForeignId: operation.id,
          depositForeignId: deposit.id,
          branchForeignId: branch.id,
        },
        "blocked-user",
      ),
    ).rejects.toBeInstanceOf(PermissionDenied);

    expect(database.items).toHaveLength(0);
  });

  it("finds and lists orders only from the selected branch", async () => {
    const order = Order.create(
      "order-1",
      1,
      null,
      seller,
      client,
      operation,
      [],
      deposit,
      branch,
    );
    const ignored = Order.create(
      "order-2",
      1,
      null,
      seller,
      client,
      operation,
      [],
      deposit,
      otherBranch,
    );
    database = InMemoryOrderDb.create([order, ignored]);

    await expect(
      FindOrderByIdUsecase.create(database, allowAllPermissionGateway).execute({
        id: order.id,
        branchForeignId: branch.id,
      }),
    ).resolves.toMatchObject({ id: order.id, orderNumber: 1 });

    const listed = await ListOrderUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({
      branchForeignId: branch.id,
    });
    expect(listed.orders).toHaveLength(1);
    expect(listed.orders[0].id).toBe(order.id);
  });

  it("links an existing order to an invoice", async () => {
    const order = Order.create(
      "order-1",
      1,
      null,
      seller,
      client,
      operation,
      [],
      deposit,
      branch,
    );
    database = InMemoryOrderDb.create([order]);

    const output = await UpdateOrderUsecase.create(
      database,
      {} as any,
      gateways.seller,
      gateways.client,
      gateways.operation,
      { listByOrderFk: async () => [] } as any,
      gateways.deposit,
      allowAllPermissionGateway,
    ).execute({
      id: order.id,
      invoiceForeignId: "invoice-1",
      sellerForeignId: seller.id,
      clientForeignId: client.id,
      operationForeignId: operation.id,
      depositForeignId: deposit.id,
      branchForeignId: branch.id,
    });

    expect(output).toMatchObject({ id: order.id, orderNumber: 1 });
    expect(database.items[0].invoiceForeignId).toBe("invoice-1");
  });
});
