import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { beforeEach, describe, expect, it } from "vitest";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { Company } from "@/domain/entities/company-module/company/company";
import { Payment } from "@/domain/entities/cashier-module/payment/payment";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { CreatePaymentUsecase } from "@/usecases/payment-usecases/create-payment.usecase";
import { FindPaymentByIdUsecase } from "@/usecases/payment-usecases/find-payment-by-id.usecase";
import { ListPaymentUsecase } from "@/usecases/payment-usecases/list-payment.usecase";
import { UpdatePaymentUsecase } from "@/usecases/payment-usecases/update-payment.usecase";
import { InMemoryPaymentDb } from "./in-memory-payment-db";

describe("payment use cases", () => {
  const company = Company.create("company-1", "Ximcot", "12345678");
  const branch = Branch.create("branch-1", "Main", "1", company);
  const otherBranch = Branch.create("branch-2", "Other", "2", company);
  const bankAccount = { id: "bank-1", bank: "001", branch } as any;
  const gateways = {
    bankAccount: { findById: async () => bankAccount },
    cashierSession: { findById: async () => ({ id: "session-1" }) },
    invoice: { findById: async () => ({ id: "invoice-1" }) },
    branch: { findById: async () => branch },
    user: { findByUsername: async () => ({ id: "user-1" }) },
  } as any;
  const input = {
    totalValue: 100,
    bankAccountForeignId: bankAccount.id,
    cashierSessionForeignId: null,
    invoiceForeignId: "invoice-1",
    branchForeignId: branch.id,
    username: "tester",
  };
  let database: InMemoryPaymentDb;

  beforeEach(() => {
    database = InMemoryPaymentDb.create();
  });

  it("creates a payment with valid relations", async () => {
    const output = await CreatePaymentUsecase.create(
      database,
      gateways.bankAccount,
      gateways.cashierSession,
      gateways.invoice,
      gateways.branch,
      gateways.user,
      allowAllPermissionGateway,
    ).execute(input);

    expect(output).toMatchObject({
      totalValue: 100,
      invoiceForeignId: "invoice-1",
    });
    expect(database.items[0].branch).toBe(branch);
  });

  it("rejects creation when the invoice does not exist", async () => {
    await expect(
      CreatePaymentUsecase.create(
        database,
        gateways.bankAccount,
        gateways.cashierSession,
        { findById: async () => undefined } as any,
        gateways.branch,
        gateways.user,
        allowAllPermissionGateway,
      ).execute(input),
    ).rejects.toBeInstanceOf(ResourceNotFoundError);
  });

  it("finds and lists payments by branch", async () => {
    const payment = Payment.create(
      "payment-1",
      100,
      null,
      "invoice-1",
      [],
      bankAccount,
      branch,
    );
    const ignored = Payment.create(
      "payment-2",
      50,
      null,
      "invoice-2",
      [],
      bankAccount,
      otherBranch,
    );
    database = InMemoryPaymentDb.create([payment, ignored]);

    await expect(
      FindPaymentByIdUsecase.create(
        database,
        allowAllPermissionGateway,
      ).execute({ id: payment.id }),
    ).resolves.toMatchObject({ id: payment.id, totalValue: 100 });

    const listed = await ListPaymentUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ branchForeignId: branch.id });
    expect(listed.payments).toHaveLength(1);
    expect(listed.payments[0].id).toBe(payment.id);
  });

  it("updates an existing payment without changing its id", async () => {
    const payment = Payment.create(
      "payment-1",
      100,
      null,
      "invoice-1",
      [],
      bankAccount,
      branch,
    );
    database = InMemoryPaymentDb.create([payment]);

    const output = await UpdatePaymentUsecase.create(
      database,
      gateways.bankAccount,
      gateways.cashierSession,
      gateways.invoice,
      gateways.branch,
      gateways.user,
      allowAllPermissionGateway,
    ).execute({ ...input, id: payment.id, totalValue: 150 });

    expect(output).toMatchObject({ id: payment.id, totalValue: 150 });
    expect(database.items[0].totalValue).toBe(150);
  });
});
