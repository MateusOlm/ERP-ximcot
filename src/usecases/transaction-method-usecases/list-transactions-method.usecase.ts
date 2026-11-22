import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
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

export class ListTransactionMethodUsecase
  implements
    Usecase<ListTransactionMethodInputDto, ListTransactionMethodOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private transactionMethodGateway: TransactionMethodGateway,
  ) {}

  public static create(
    transactionMethodGateway: TransactionMethodGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListTransactionMethodUsecase(transactionMethodGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    input: ListTransactionMethodInputDto,

    authenticatedUsername?: string,
  ): Promise<ListTransactionMethodOutputDto> {
    let transactionMethods: TransactionMethod[];

    let permission: boolean;
    [transactionMethods, permission] = await Promise.all([
      this.transactionMethodGateway.list(),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        TransactionMethod.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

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
