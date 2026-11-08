import { CashierTransactionGateway } from "@/domain/entities/cashier-module/cashier-transaction/cashier-transaction.gateway";
import { Usecase } from "../usecases";
import { CashierTransaction } from "@/domain/entities/cashier-module/cashier-transaction/cashier-transaction";

export type CreateCashierTransactionInputDto = {
  instant: string;
  value: number;
  transactionMethodForeignId: string;
};

export type CreateCashierTransactionOutputDto = {
  id: string;
  instant: string;
  value: number;
  transactionMethodForeignId: string;
};

export class CreateCashierTransactionUsecase implements Usecase<
  CreateCashierTransactionInputDto,
  CreateCashierTransactionOutputDto
> {
  private constructor(
    private cashierTransactionGateway: CashierTransactionGateway,
  ) {}

  public static create(cashierTransactionGateway: CashierTransactionGateway) {
    return new CreateCashierTransactionUsecase(cashierTransactionGateway);
  }

  async execute({
    instant,
    value,
    transactionMethodForeignId,
  }: CreateCashierTransactionInputDto): Promise<CreateCashierTransactionOutputDto> {
    const newCashierTransaction = CashierTransaction.create(
      undefined,
      instant,
      value,
      transactionMethodForeignId,
    );

    await this.cashierTransactionGateway.save(newCashierTransaction);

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
