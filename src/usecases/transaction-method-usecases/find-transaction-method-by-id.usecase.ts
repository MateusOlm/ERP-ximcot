import { TransactionMethodGateway } from "@/domain/entities/transaction-method/transaction-method.gateway";
import { Usecase } from "../usecases";
import { TransactionMethod } from "@/domain/entities/transaction-method/transaction-method";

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
  private constructor(private transactionMethodGateway: TransactionMethodGateway) {}

  public static create(transactionMethodGateway: TransactionMethodGateway) {
    return new FindTransactionMethodByIdUsecase(transactionMethodGateway);
  }

  async execute({
    id,
  }: FindTransactionMethodByIdInputDto): Promise<FindTransactionMethodByIdOutputDto> {
    let transactionMethod: TransactionMethod;

    transactionMethod = await this.transactionMethodGateway.findById(id);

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
