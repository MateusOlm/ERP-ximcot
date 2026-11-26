import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { CashierTransactionGateway } from "@/domain/entities/cashier-module/cashier-transaction/cashier-transaction.gateway";
import { Usecase } from "../usecases";
import { CashierTransaction } from "@/domain/entities/cashier-module/cashier-transaction/cashier-transaction";
import { CashierSessionGateway } from "@/domain/entities/cashier-module/cashier-session/cashier-session.gateway";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";

export type CreateCashierTransactionInputDto = {
  instant: string;
  value: number;
  transactionMethodForeignId: string;
  branchForeignId: string;
};

export type CreateCashierTransactionOutputDto = {
  id: string;
  instant: string;
  value: number;
  transactionMethodForeignId: string;
};

export class CreateCashierTransactionUsecase
  implements
    Usecase<CreateCashierTransactionInputDto, CreateCashierTransactionOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private cashierTransactionGateway: CashierTransactionGateway,
    private cashierSessionGateway: Pick<CashierSessionGateway, "findLastCashierByUsername">,
  ) {}

  public static create(
    cashierTransactionGateway: CashierTransactionGateway,
    authorizationGateway: PermissionGateway,
    cashierSessionGateway: Pick<CashierSessionGateway, "findLastCashierByUsername">,
  ) {
    const usecase = new CreateCashierTransactionUsecase(
      cashierTransactionGateway,
      cashierSessionGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    {
      instant,
      value,
      transactionMethodForeignId,
      branchForeignId,
    }: CreateCashierTransactionInputDto,
    authenticatedUsername?: string,
  ): Promise<CreateCashierTransactionOutputDto> {
    const newCashierTransaction = CashierTransaction.create(
      undefined,
      instant,
      value,
      transactionMethodForeignId,
    );

    const [permission] = await Promise.all([
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        CashierTransaction.moduleName,
        "POST",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const session = await this.cashierSessionGateway.findLastCashierByUsername(
      authenticatedUsername ?? "",
      branchForeignId,
    );
    if (!session || session.closeInstant) {
      throw new IllegalOperationError("An open cashier session is required");
    }
    await this.cashierTransactionGateway.save(newCashierTransaction, session.id);

    const output = this.presentOutput(newCashierTransaction);

    return output;
  }

  private presentOutput(
    cashierTransaction: CashierTransaction,
  ): CreateCashierTransactionOutputDto {
    const output: CreateCashierTransactionOutputDto = {
      id: cashierTransaction.id,
      instant: cashierTransaction.instant,
      value: cashierTransaction.value,
      transactionMethodForeignId: cashierTransaction.transactionTypeForeignId,
    };

    return output;
  }
}
