import { TransactionMethodGateway } from "@/domain/entities/cashier-module/transaction-method/transaction-method.gateway";
import { Usecase } from "../usecases";
import { TransactionMethod } from "@/domain/entities/cashier-module/transaction-method/transaction-method";

export type CreateTransactionMethodInputDto = {
  name: string;
  isIncome: boolean;
  isNegative: boolean;
};

export type CreateTransactionMethodOutputDto = {
  id: string;
  name: string;
  isIncome: boolean;
  isNegative: boolean;
};

export class CreateTransactionMethodUsecase implements Usecase<
  CreateTransactionMethodInputDto,
  CreateTransactionMethodOutputDto
> {
  private constructor(private transactionMethodGateway: TransactionMethodGateway) {}

  public static create(transactionMethodGateway: TransactionMethodGateway) {
    return new CreateTransactionMethodUsecase(transactionMethodGateway);
  }

  async execute({
    name,
    isIncome,
    isNegative,
  }: CreateTransactionMethodInputDto): Promise<CreateTransactionMethodOutputDto> {
    const newTransactionMethod = TransactionMethod.create(
      undefined,
      name,
      isIncome,
      isNegative,
    );

    await this.transactionMethodGateway.save(newTransactionMethod);

    const output = this.presentOutput(newTransactionMethod);

    return output;
  }

  private presentOutput(
    transactionMethod: TransactionMethod,
  ): CreateTransactionMethodOutputDto {
    const output: CreateTransactionMethodOutputDto = {
      id: transactionMethod.id,
      name: transactionMethod.name,
      isIncome: transactionMethod.isIncome,
      isNegative: transactionMethod.isNegative,
    };

    return output;
  }
}
