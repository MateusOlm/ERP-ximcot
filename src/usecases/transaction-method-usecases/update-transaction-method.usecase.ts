import { TransactionMethodGateway } from "@/domain/entities/transaction-method/transaction-method.gateway";
import { Usecase } from "../usecases";
import { TransactionMethod } from "@/domain/entities/transaction-method/transaction-method";

export type UpdateTransactionMethodInputDto = {
  name: string;
  isIncome: boolean;
  isNegative: boolean;
};

export type UpdateTransactionMethodOutputDto = {
  id: string;
  name: string;
  isIncome: boolean;
  isNegative: boolean;
};

export class UpdateTransactionMethodUsecase implements Usecase<
  UpdateTransactionMethodInputDto,
  UpdateTransactionMethodOutputDto
> {
  private constructor(private transactionMethodGateway: TransactionMethodGateway) {}

  public static create(transactionMethodGateway: TransactionMethodGateway) {
    return new UpdateTransactionMethodUsecase(transactionMethodGateway);
  }

  async execute({
    name,
    isIncome,
    isNegative,
  }: UpdateTransactionMethodInputDto): Promise<UpdateTransactionMethodOutputDto> {
    const updateTransactionMethod = TransactionMethod.create(
      undefined,
      name,
      isIncome,
      isNegative,
    );

    await this.transactionMethodGateway.save(updateTransactionMethod);

    const output = this.presentOutput(updateTransactionMethod);

    return output;
  }

  private presentOutput(
    transactionMethod: TransactionMethod,
  ): UpdateTransactionMethodOutputDto {
    const output: UpdateTransactionMethodOutputDto = {
      id: transactionMethod.id,
      name: transactionMethod.name,
      isIncome: transactionMethod.isIncome,
      isNegative: transactionMethod.isNegative,
    };

    return output;
  }
}
