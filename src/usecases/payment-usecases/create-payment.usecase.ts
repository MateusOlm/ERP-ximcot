import { BankAccountGateway } from "@/domain/entities/bank-account/bank-account.gateway";
import { BranchGateway } from "@/domain/entities/branch/branch.gateway";
import { CashierSessionGateway } from "@/domain/entities/cashier-session/cashier-session.gateway";
import { InvoiceGateway } from "@/domain/entities/invoice/invoice.gateway";
import { Payment } from "@/domain/entities/payment/payment";
import { PaymentGateway } from "@/domain/entities/payment/payment.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type CreatePaymentInputDTO = {
  instant: string;
  totalValue: number;
  bankAccountForeignId: string;
  cashierSessionForeignId: string | null;
  invoiceForeignId: string;
  branchForeignId: string;
};

export type CreatePaymentOutputDTO = {
  id: string;
  instant: string;
  totalValue: number;
  cashierSessionForeignId: string | null;
  invoiceForeignId: string;

  paymentItems: {
    id: string;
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
  ) {}

  public static create(
    paymentGateway: PaymentGateway,
    bankAccountGateway: BankAccountGateway,
    cashierSessionGateway: CashierSessionGateway,
    invoiceGateway: InvoiceGateway,
    branchGateway: BranchGateway,
  ) {
    return new CreatePaymentUsecase(
      paymentGateway,
      bankAccountGateway,
      cashierSessionGateway,
      invoiceGateway,
      branchGateway,
    );
  }

  public async execute({
    instant,
    totalValue,
    bankAccountForeignId,
    cashierSessionForeignId,
    invoiceForeignId,
    branchForeignId,
  }: CreatePaymentInputDTO): Promise<CreatePaymentOutputDTO> {
    const [bankAccount, cashierSession, invoice, branch] = await Promise.all([
      this.bankAccountGateway.findById(bankAccountForeignId),
      this.cashierSessionGateway.findById(cashierSessionForeignId),
      this.invoiceGateway.findById(invoiceForeignId),
      this.branchGateway.findById(branchForeignId),
    ]);

    if (!bankAccount || !cashierSession || !invoice) {
      throw new ResourceNotFoundError(
        "Not found a bank account or a cashier session or a invoice with submitted id",
      );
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
      instant: payment.instant,
      totalValue: payment.totalValue,
      cashierSessionForeignId: payment.cashierSessionForeignId,
      invoiceForeignId: payment.invoiceForeignId,
      paymentItems: payment.paymentItems.map((paymentItem) => {
        return {
          id: paymentItem.id,
          paymentDate: paymentItem.paymentDate,
          installmentPrice: paymentItem.installmentPrice,
          isPaid: paymentItem.isPaid,
        };
      }),
    };

    return output;
  }
}
