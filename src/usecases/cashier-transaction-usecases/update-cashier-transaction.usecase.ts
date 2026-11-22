import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { CashierTransactionGateway } from "@/domain/entities/cashier-module/cashier-transaction/cashier-transaction.gateway";
import { Usecase } from "../usecases";
import { CashierTransaction } from "@/domain/entities/cashier-module/cashier-transaction/cashier-transaction";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdateCashierTransactionInputDto = {
  id: string;
  instant: string;
  value: number;
  transactionMethodForeignId: string;
};

export type UpdateCashierTransactionOutputDto = {
  id: string;
  instant: string;
  value: number;
  transactionMethodForeignId: string;
};

export class UpdateCashierTransactionUsecase
  implements
    Usecase<UpdateCashierTransactionInputDto, UpdateCashierTransactionOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private cashierTransactionGateway: CashierTransactionGateway,
  ) {}

  public static create(
    cashierTransactionGateway: CashierTransactionGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdateCashierTransactionUsecase(
      cashierTransactionGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    {
      id,
      instant,
      value,
      transactionMethodForeignId,
    }: UpdateCashierTransactionInputDto,
    authenticatedUsername?: string,
  ): Promise<UpdateCashierTransactionOutputDto> {
    const [existCashierTransaction, permission] = await Promise.all([
      this.cashierTransactionGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        CashierTransaction.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!existCashierTransaction) {
      throw new ResourceNotFoundError(
        "Not found a cashier transaction with submitted id",
      );
    }

    const updatedCashierTransaction = CashierTransaction.create(
      id,
      instant,
      value,
      transactionMethodForeignId,
    );

    await this.cashierTransactionGateway.save(updatedCashierTransaction);

    const output = this.presentOutput(updatedCashierTransaction);

    return output;
  }

  private presentOutput(
    cashierTransaction: CashierTransaction,
  ): UpdateCashierTransactionOutputDto {
    const output: UpdateCashierTransactionOutputDto = {
      id: cashierTransaction.id,
      instant: cashierTransaction.instant,
      value: cashierTransaction.value,
      transactionMethodForeignId: cashierTransaction.transactionTypeForeignId,
    };

    return output;
  }
}
