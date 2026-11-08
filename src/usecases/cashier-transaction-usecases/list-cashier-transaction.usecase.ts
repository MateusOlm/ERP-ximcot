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

export class ListCashierTransactionsUsecase implements Usecase<
  ListCashierTransactionsInputDto,
  ListCashierTransactionsOutputDto
> {
  private constructor(
    private cashierTransactionGateway: CashierTransactionGateway,
  ) {}

  public static create(cashierTransactionGateway: CashierTransactionGateway) {
    return new ListCashierTransactionsUsecase(cashierTransactionGateway);
  }

  async execute(
    input: ListCashierTransactionsInputDto,
  ): Promise<ListCashierTransactionsOutputDto> {
    let cashierTransactions: CashierTransaction[];

    cashierTransactions = await this.cashierTransactionGateway.list();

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
          transactionMethodForeignId: cashierTransaction.transactionTypeForeignId,
        };
      }),
    };
  }
}
