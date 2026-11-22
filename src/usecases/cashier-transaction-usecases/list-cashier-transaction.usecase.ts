import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { CashierTransactionGateway } from "@/domain/entities/cashier-module/cashier-transaction/cashier-transaction.gateway";
import { Usecase } from "../usecases";
import { CashierTransaction } from "@/domain/entities/cashier-module/cashier-transaction/cashier-transaction";

export type ListCashierTransactionsInputDto = void;

export type ListCashierTransactionsOutputDto = {
  cashierTransactions: {
    id: string;
    instant: string;
    value: number;
    transactionMethodForeignId: string;
  }[];
};

export class ListCashierTransactionsUsecase
  implements
    Usecase<ListCashierTransactionsInputDto, ListCashierTransactionsOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private cashierTransactionGateway: CashierTransactionGateway,
  ) {}

  public static create(
    cashierTransactionGateway: CashierTransactionGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListCashierTransactionsUsecase(
      cashierTransactionGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    input: ListCashierTransactionsInputDto,

    authenticatedUsername?: string,
  ): Promise<ListCashierTransactionsOutputDto> {
    let cashierTransactions: CashierTransaction[];

    let permission: boolean;
    [cashierTransactions, permission] = await Promise.all([
      this.cashierTransactionGateway.list(),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        CashierTransaction.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const output = this.presentOutput(cashierTransactions);

    return output;
  }

  private presentOutput(
    cashierTransactions: CashierTransaction[],
  ): ListCashierTransactionsOutputDto {
    return {
      cashierTransactions: cashierTransactions.map((cashierTransaction) => {
        return {
          id: cashierTransaction.id,
          instant: cashierTransaction.instant,
          value: cashierTransaction.value,
          transactionMethodForeignId:
            cashierTransaction.transactionTypeForeignId,
        };
      }),
    };
  }
}
