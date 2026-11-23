import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { UserGateway } from "@/domain/entities/access-module/user/user.gateway";
import { BankAccountGateway } from "@/domain/entities/cashier-module/bank-account/bank-account.gateway";
import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { CashierSession } from "@/domain/entities/cashier-module/cashier-session/cashier-session";
import { CashierSessionGateway } from "@/domain/entities/cashier-module/cashier-session/cashier-session.gateway";
import { InvoiceGateway } from "@/domain/entities/invoice-module/invoice/invoice.gateway";
import { Payment } from "@/domain/entities/cashier-module/payment/payment";
import { PaymentGateway } from "@/domain/entities/cashier-module/payment/payment.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type UpdatePaymentInputDTO = {
  id: string;
  totalValue: number;
  bankAccountForeignId: string;
  cashierSessionForeignId: string | null;
  invoiceForeignId: string;
  branchForeignId: string;
  username: string;
};

export type UpdatePaymentOutputDTO = {
  id: string;
  bankAccountForeignId: string;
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

export class UpdatePaymentUsecase
  implements Usecase<UpdatePaymentInputDTO, UpdatePaymentOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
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

    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdatePaymentUsecase(
      paymentGateway,
      bankAccountGateway,
      cashierSessionGateway,
      invoiceGateway,
      branchGateway,
      userGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    {
      id,
      totalValue,
      bankAccountForeignId,
      cashierSessionForeignId,
      invoiceForeignId,
      branchForeignId,
      username,
    }: UpdatePaymentInputDTO,
    authenticatedUsername?: string,
  ): Promise<UpdatePaymentOutputDTO> {
    const [existPayment, permission] = await Promise.all([
      this.paymentGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Payment.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!existPayment) {
      throw new ResourceNotFoundError("Not found a payment with submitted id");
    }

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
    const user = await this.userGateway.findByUsername(username);
    if (!user) throw new ResourceNotFoundError("User not found");

    if (cashierSessionForeignId) {
      cashierSession = await this.cashierSessionGateway.findById(
        cashierSessionForeignId,
        branchForeignId,
        user.id,
      );

      if (!cashierSession) {
        throw new ResourceNotFoundError(
          "Not found a cashier session with submitted id",
        );
      }
    }

    const updatePayment = Payment.create(
      id,
      totalValue,
      cashierSessionForeignId,
      invoiceForeignId,
      [],
      bankAccount,
      branch,
    );

    await this.paymentGateway.update(updatePayment);

    const output = this.presentOutput(updatePayment);

    return output;
  }

  private presentOutput(payment: Payment): UpdatePaymentOutputDTO {
    const output: UpdatePaymentOutputDTO = {
      id: payment.id,
      bankAccountForeignId: payment.bankAccount.id,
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
