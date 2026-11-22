import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { CashierTransactionGateway } from "@/domain/entities/cashier-module/cashier-transaction/cashier-transaction.gateway";
import { Usecase } from "../usecases";
import { CashierTransaction } from "@/domain/entities/cashier-module/cashier-transaction/cashier-transaction";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindCashierTransactionByIdInputDto = {
  id: string;
};

export type FindCashierTransactionByIdOutputDto = {
  id: string;
  instant: string;
  value: number;
  transactionMethodForeignId: string;
};

export class FindCashierTransactionByIdUsecase
  implements
    Usecase<
      FindCashierTransactionByIdInputDto,
      FindCashierTransactionByIdOutputDto
    >
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private cashierTransactionGateway: CashierTransactionGateway,
  ) {}

  public static create(
    cashierTransactionGateway: CashierTransactionGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindCashierTransactionByIdUsecase(
      cashierTransactionGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { id }: FindCashierTransactionByIdInputDto,
    authenticatedUsername?: string,
  ): Promise<FindCashierTransactionByIdOutputDto> {
    let cashierTransaction: CashierTransaction;

    let permission: boolean;
    [cashierTransaction, permission] = await Promise.all([
      this.cashierTransactionGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        CashierTransaction.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!cashierTransaction) {
      throw new ResourceNotFoundError(
        "Not found a cashier transaction with the submitted id",
      );
    }

    const output = this.presentOutput(cashierTransaction);

    return output;
  }

  private presentOutput(
    cashierTransaction: CashierTransaction,
  ): FindCashierTransactionByIdOutputDto {
    const output: FindCashierTransactionByIdOutputDto = {
      id: cashierTransaction.id,
      instant: cashierTransaction.instant,
      value: cashierTransaction.value,
      transactionMethodForeignId: cashierTransaction.transactionTypeForeignId,
    };

    return output;
  }
}
