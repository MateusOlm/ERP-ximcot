import { TransactionMethodGateway } from "@/domain/entities/cashier-module/transaction-method/transaction-method.gateway";
import { Usecase } from "../usecases";
import { TransactionMethod } from "@/domain/entities/cashier-module/transaction-method/transaction-method";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindTransactionMethodByIdInputDto = {
  id: string;
};

export type FindTransactionMethodByIdOutputDto = {
  id: string;
  name: string;
  isIncome: boolean;
  isNegative: boolean;
};

export class FindTransactionMethodByIdUsecase implements Usecase<
  FindTransactionMethodByIdInputDto,
  FindTransactionMethodByIdOutputDto
> {
  private constructor(
    private transactionMethodGateway: TransactionMethodGateway,
  ) {}

  public static create(transactionMethodGateway: TransactionMethodGateway) {
    return new FindTransactionMethodByIdUsecase(transactionMethodGateway);
  }

  async execute({
    id,
  }: FindTransactionMethodByIdInputDto): Promise<FindTransactionMethodByIdOutputDto> {
    let transactionMethod: TransactionMethod;

    transactionMethod = await this.transactionMethodGateway.findById(id);

    if (!transactionMethod) {
      throw new ResourceNotFoundError(
        "Not found a transaction method with submitted id",
      );
    }

    const output = this.presentOutput(transactionMethod);

    return output;
  }

  private presentOutput(
    transactionMethod: TransactionMethod,
  ): FindTransactionMethodByIdOutputDto {
    const output: FindTransactionMethodByIdOutputDto = {
      id: transactionMethod.id,
      name: transactionMethod.name,
      isIncome: transactionMethod.isIncome,
      isNegative: transactionMethod.isNegative,
    };

    return output;
  }
}
