import { ListInvoiceByProductUsecase } from "@/usecases/invoice-usecases/list-invoice-by-product.usecase";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { beforeEach, describe, expect, it } from "vitest";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { Company } from "@/domain/entities/company-module/company/company";
import { Invoice } from "@/domain/entities/invoice-module/invoice/invoice";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { CreateInvoiceUsecase } from "@/usecases/invoice-usecases/create-invoice.usecase";
import { FindInvoiceByIdUsecase } from "@/usecases/invoice-usecases/find-invoice-by-id";
import { ListInvoiceUsecase } from "@/usecases/invoice-usecases/list-invoice.usecase";
import { UpdateInvoiceUsecase } from "@/usecases/invoice-usecases/update-invoice.usecase";
import { InMemoryInvoiceDb } from "./in-memory-invoice-db";

describe("invoice use cases", () => {
  const company = Company.create("company-1", "Ximcot", "12345678");
  const branch = Branch.create("branch-1", "Main", "1", company);
  const operation = {
    id: "operation-1",
    name: "Purchase",
    isInput: true,
  } as any;
  const address = {
    companyName: "Company Ltd",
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
  };
  const partner = {
    id: "partner-1",
    name: "Supplier",
    ...address,
    partnerItems: [{ isEnable: true, partnerType: { name: "MANUFACTOR" } }],
  } as any;
  const transporter = {
    id: "transporter-1",
    name: "Carrier",
    ...address,
    partnerItems: [{ isEnable: true, partnerType: { name: "TRANSPORTER" } }],
  } as any;
  const operationGateway = { findById: async () => operation } as any;
  const partnerGateway = {
    findById: async (id: string) => (id === partner.id ? partner : transporter),
  } as any;
  const branchGateway = { findById: async () => branch } as any;
  const input = {
    invoiceNumber: 10,
    freight_type: "CIF",
    operationForeignId: operation.id,
    partnerForeignId: partner.id,
    transporterForeignId: transporter.id,
    branchForeignId: branch.id,
    orderForeignId: null,
    paymentForeignId: null,
  };
  let database: InMemoryInvoiceDb;

  beforeEach(() => {
    database = InMemoryInvoiceDb.create();
  });

  it("returns product movements as single items and isolates the branch", async () => {
    const product = {
      id: "product-1",
      code: "P1",
      description: "Product",
      manufactor: partner,
    };
    const item = {
      id: "item-1",
      invoiceForeignId: "input",
      quantity: 2,
      unitPrice: 10,
      deposit: { id: "deposit-1", name: "Stock" },
      product,
    };
    const other = {
      ...item,
      id: "other-item",
      product: { ...product, id: "product-2" },
    };
    const otherBranch = Branch.create("branch-2", "Other", "2", company);
    database = InMemoryInvoiceDb.create([
      Invoice.create(
        "input",
        1,
        "CIF",
        operation,
        null,
        partner,
        branch,
        transporter,
        [other, item] as any,
        null,
        branch,
      ),
      Invoice.create(
        "output",
        2,
        "CIF",
        { ...operation, isInput: false },
        null,
        branch,
        partner,
        transporter,
        [{ ...item, id: "output-item", invoiceForeignId: "output" }] as any,
        null,
        branch,
      ),
      Invoice.create(
        "other-branch",
        1,
        "CIF",
        operation,
        null,
        partner,
        otherBranch,
        transporter,
        [item] as any,
        null,
        otherBranch,
      ),
      Invoice.create(
        "other-product",
        3,
        "CIF",
        operation,
        null,
        partner,
        branch,
        transporter,
        [other] as any,
        null,
        branch,
      ),
    ]);
    const input = { branchForeignId: branch.id, productForeignId: product.id };
    const output = await ListInvoiceByProductUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute(input, "qa-user");
    expect(output.invoices.map((invoice) => invoice.id)).toEqual([
      "input",
      "output",
    ]);
    expect(output.invoices.map((invoice) => invoice.operation.isInput)).toEqual(
      [true, false],
    );
    expect(output.invoices[0].invoiceItems).toEqual({
      ...item,
      product: {
        id: product.id,
        code: product.code,
        description: product.description,
        manufactor: { id: partner.id, name: partner.name },
      },
    });
    expect(output.invoices[0].partner).toEqual({
      id: partner.id,
      name: partner.name,
    });
    expect(output.invoices[0]).not.toHaveProperty("transporter");
    expect(
      (
        await ListInvoiceUsecase.create(
          database,
          allowAllPermissionGateway,
        ).execute(input)
      ).invoices,
    ).toHaveLength(3);
    expect(
      await ListInvoiceByProductUsecase.create(
        database,
        allowAllPermissionGateway,
      ).execute({ ...input, productForeignId: "missing" }),
    ).toEqual({ invoices: [] });
    await expect(
      ListInvoiceByProductUsecase.create(database, {
        ...allowAllPermissionGateway,
        canAccessModule: async () => false,
      }).execute(input, "denied"),
    ).rejects.toBeInstanceOf(PermissionDenied);
  });

  it("creates an input invoice with valid partner roles", async () => {
    const output = await CreateInvoiceUsecase.create(
      database,
      operationGateway,
      partnerGateway,
      branchGateway,
      {} as any,
      {} as any,
      allowAllPermissionGateway,
    ).execute(input);

    expect(output).toMatchObject({
      invoiceNumber: 10,
      freight_type: "CIF",
      operation: { id: operation.id },
      emitter: { id: partner.id },
      addressee: { id: branch.id },
      partner: { id: partner.id },
      transporter: { id: transporter.id },
    });
    expect(database.items).toHaveLength(1);
    expect(database.items[0].emitter).toBe(partner);
    expect(database.items[0].addressee).toBe(branch);
  });

  it("creates an output invoice before its payment exists", async () => {
    const saleOperation = {
      id: "sale-operation",
      name: "Sale",
      isInput: false,
    } as any;
    const client = {
      ...partner,
      id: "client-1",
      partnerItems: [{ isEnable: true, partnerType: { name: "CLIENT" } }],
    } as any;
    const order = {
      id: "order-1",
      orderNumber: 7,
      operation: saleOperation,
      seller: { id: "seller-1", name: "Seller" },
      client,
    } as any;
    const output = await CreateInvoiceUsecase.create(
      database,
      { findById: async () => saleOperation } as any,
      {
        findById: async (id: string) =>
          id === client.id ? client : transporter,
      } as any,
      branchGateway,
      { findById: async () => order } as any,
      {} as any,
      allowAllPermissionGateway,
    ).execute({
      ...input,
      operationForeignId: saleOperation.id,
      partnerForeignId: client.id,
      orderForeignId: order.id,
    });
    expect(output.order?.id).toBe(order.id);
    expect(output.emitter.id).toBe(branch.id);
    expect(output.addressee.id).toBe(client.id);
    expect(output.payment).toBeNull();
    expect(database.items[0].emitter).toBe(branch);
    expect(database.items[0].addressee).toBe(client);
  });

  it("rejects creation when a required relation is missing", async () => {
    await expect(
      CreateInvoiceUsecase.create(
        database,
        { findById: async () => undefined } as any,
        partnerGateway,
        branchGateway,
        {} as any,
        {} as any,
        allowAllPermissionGateway,
      ).execute(input),
    ).rejects.toBeInstanceOf(ResourceNotFoundError);
  });

  it("finds and lists invoices", async () => {
    const invoice = Invoice.create(
      "invoice-1",
      10,
      "CIF",
      operation,
      null,
      partner,
      branch,
      transporter,
      [],
      null,
      branch,
    );
    database = InMemoryInvoiceDb.create([invoice]);

    await expect(
      FindInvoiceByIdUsecase.create(
        database,
        allowAllPermissionGateway,
      ).execute({ id: invoice.id }),
    ).resolves.toMatchObject({ id: invoice.id, invoiceNumber: 10 });

    const listed = await ListInvoiceUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ branchForeignId: branch.id });
    expect(listed.invoices).toHaveLength(1);
    expect(listed.invoices[0].id).toBe(invoice.id);
  });

  it("updates an existing invoice", async () => {
    const invoice = Invoice.create(
      "invoice-1",
      10,
      "CIF",
      operation,
      null,
      partner,
      branch,
      transporter,
      [],
      null,
      branch,
    );
    database = InMemoryInvoiceDb.create([invoice]);

    const output = await UpdateInvoiceUsecase.create(
      database,
      operationGateway,
      partnerGateway,
      branchGateway,
      {} as any,
      {} as any,
      allowAllPermissionGateway,
    ).execute({ ...input, id: invoice.id, freight_type: "FOB" });

    expect(output).toMatchObject({ id: invoice.id, freight_type: "FOB" });
    expect(database.items[0].freight_type).toBe("FOB");
  });
});
