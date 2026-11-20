import { BankAccountGateway } from "@/domain/entities/company-module/bank-account/bank-account.gateway";
import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { CashierSession } from "@/domain/entities/cashier-module/cashier-session/cashier-session";
import { CashierSessionGateway } from "@/domain/entities/cashier-module/cashier-session/cashier-session.gateway";
import { InvoiceGateway } from "@/domain/entities/invoice-module/invoice/invoice.gateway";
import { Payment } from "@/domain/entities/cashier-module/payment/payment";
import { PaymentGateway } from "@/domain/entities/cashier-module/payment/payment.gateway";
import { UserGateway } from "@/domain/entities/access-module/user/user.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type CreatePaymentInputDTO = {
  instant: string;
  totalValue: number;
  bankAccountForeignId: string;
  cashierSessionForeignId: string | null;
  invoiceForeignId: string;
  branchForeignId: string;
  userForeignId: string;
};

export type CreatePaymentOutputDTO = {
  id: string;
  bankAccountForeignId: string;
  instant: string;
  totalValue: number;
  cashierSessionForeignId: string | null;
  invoiceForeignId: string;

  paymentItems: {
    id: string;
    paymentMethodForeignId: string;
    paymentDate: string;
    installmentPrice: number;
    isPaid: string;
  }[];
};

export class CreatePaymentUsecase implements Usecase<
  CreatePaymentInputDTO,
  CreatePaymentOutputDTO
> {
  private constructor(
    private readonly paymentGateway: PaymentGateway,
    private readonly bankAccountGateway: BankAccountGateway,
    private readonly cashierSessionGateway: CashierSessionGateway,
    private readonly invoiceGateway: InvoiceGateway,
    private readonly branchGateway: BranchGateway,
    private readonly userGateway: UserGateway,
  ) {}

  public static create(
    paymentGateway: PaymentGateway,
    bankAccountGateway: BankAccountGateway,
    cashierSessionGateway: CashierSessionGateway,
    invoiceGateway: InvoiceGateway,
    branchGateway: BranchGateway,
    userGateway: UserGateway,
  ) {
    return new CreatePaymentUsecase(
      paymentGateway,
      bankAccountGateway,
      cashierSessionGateway,
      invoiceGateway,
      branchGateway,
      userGateway,
    );
  }

  public async execute({
    instant,
    totalValue,
    bankAccountForeignId,
    cashierSessionForeignId,
    invoiceForeignId,
    branchForeignId,
    userForeignId,
  }: CreatePaymentInputDTO): Promise<CreatePaymentOutputDTO> {
    const [bankAccount, invoice, branch] = await Promise.all([
      this.bankAccountGateway.findById(bankAccountForeignId, branchForeignId),
      this.invoiceGateway.findById(invoiceForeignId),
      this.branchGateway.findById(branchForeignId),
    ]);

    if (!bankAccount || !invoice || !branch) {
      throw new ResourceNotFoundError(
        "Not found a bank account or a cashier session or a invoice with submitted id",
      );
    }

    let cashierSession: CashierSession;

    if (cashierSessionForeignId) {
      cashierSession = await this.cashierSessionGateway.findById(cashierSessionForeignId, branchForeignId, userForeignId);

      if (!cashierSession) {
        throw new ResourceNotFoundError("Not found a cashier session with submitted id");
      }
    }

    const newPayment = Payment.create(
      undefined,
      instant,
      totalValue,
      cashierSessionForeignId,
      invoiceForeignId,
      [],
      bankAccount,
      branch,
    );

    await this.paymentGateway.save(newPayment);

    const output = this.presentOutput(newPayment);

    return output;
  }

  private presentOutput(payment: Payment): CreatePaymentOutputDTO {
    const output: CreatePaymentOutputDTO = {
      id: payment.id,
      bankAccountForeignId: payment.bankAccount.id,
      instant: payment.instant,
      totalValue: payment.totalValue,
      cashierSessionForeignId: payment.cashierSessionForeignId,
      invoiceForeignId: payment.invoiceForeignId,
      paymentItems: payment.paymentItems.map((paymentItem) => {
        return {
          id: paymentItem.id,
        paymentMethodForeignId: paymentItem.paymentMethod.id,
          paymentDate: paymentItem.paymentDate,
          installmentPrice: paymentItem.installmentPrice,
          isPaid: paymentItem.isPaid,
        };
      }),
    };

    return output;
  }
}
