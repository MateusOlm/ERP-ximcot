import { TransactionMethodGateway } from "@/domain/entities/cashier-module/transaction-method/transaction-method.gateway";
import { Usecase } from "../usecases";
import { TransactionMethod } from "@/domain/entities/cashier-module/transaction-method/transaction-method";

export type ListTransactionMethodInputDto = void;

export type ListTransactionMethodOutputDto = {
  transactionMethods: {
    id: string;
    name: string;
    isIncome: boolean;
    isNegative: boolean;
  }[];
};

export class ListTransactionMethodUsecase implements Usecase<
  ListTransactionMethodInputDto,
  ListTransactionMethodOutputDto
> {
  private constructor(private transactionMethodGateway: TransactionMethodGateway) {}

  public static create(transactionMethodGateway: TransactionMethodGateway) {
    return new ListTransactionMethodUsecase(transactionMethodGateway);
  }

  async execute(
    input: ListTransactionMethodInputDto,
  ): Promise<ListTransactionMethodOutputDto> {
    let transactionMethods: TransactionMethod[];

    transactionMethods = await this.transactionMethodGateway.list();

    const output = this.presentOutput(transactionMethods);

    return output;
  }

  private presentOutput(
    transactionMethods: TransactionMethod[],
  ): ListTransactionMethodOutputDto {
    return {
      transactionMethods: transactionMethods.map((transactionMethod) => {
        return {
          id: transactionMethod.id,
          name: transactionMethod.name,
          isIncome: transactionMethod.isIncome,
          isNegative: transactionMethod.isNegative,
        };
      }),
    };
  }
}
