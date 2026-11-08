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

export class UpdateCashierTransactionUsecase implements Usecase<
  UpdateCashierTransactionInputDto,
  UpdateCashierTransactionOutputDto
> {
  private constructor(
    private cashierTransactionGateway: CashierTransactionGateway,
  ) {}

  public static create(cashierTransactionGateway: CashierTransactionGateway) {
    return new UpdateCashierTransactionUsecase(cashierTransactionGateway);
  }

  async execute({
    id,
    instant,
    value,
    transactionMethodForeignId,
  }: UpdateCashierTransactionInputDto): Promise<UpdateCashierTransactionOutputDto> {

    const existCashierTransaction = await this.cashierTransactionGateway.findById(id);

    if (!existCashierTransaction) {
      throw new ResourceNotFoundError("Not found a cashier transaction with submitted id");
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
