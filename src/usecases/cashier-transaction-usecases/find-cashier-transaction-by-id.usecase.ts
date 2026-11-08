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

export class FindCashierTransactionByIdUsecase implements Usecase<
  FindCashierTransactionByIdInputDto,
  FindCashierTransactionByIdOutputDto
> {
  private constructor(
    private cashierTransactionGateway: CashierTransactionGateway,
  ) {}

  public static create(cashierTransactionGateway: CashierTransactionGateway) {
    return new FindCashierTransactionByIdUsecase(cashierTransactionGateway);
  }

  async execute({
    id,
  }: FindCashierTransactionByIdInputDto): Promise<FindCashierTransactionByIdOutputDto> {
    let cashierTransaction: CashierTransaction;

    cashierTransaction = await this.cashierTransactionGateway.findById(id);

    if (!cashierTransaction) {
      throw new ResourceNotFoundError("Not found a cashier transaction with the submitted id");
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
