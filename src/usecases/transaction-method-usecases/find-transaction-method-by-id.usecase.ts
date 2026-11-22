import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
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

export class FindTransactionMethodByIdUsecase
  implements
    Usecase<
      FindTransactionMethodByIdInputDto,
      FindTransactionMethodByIdOutputDto
    >
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private transactionMethodGateway: TransactionMethodGateway,
  ) {}

  public static create(
    transactionMethodGateway: TransactionMethodGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindTransactionMethodByIdUsecase(
      transactionMethodGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { id }: FindTransactionMethodByIdInputDto,
    authenticatedUsername?: string,
  ): Promise<FindTransactionMethodByIdOutputDto> {
    let transactionMethod: TransactionMethod;

    let permission: boolean;
    [transactionMethod, permission] = await Promise.all([
      this.transactionMethodGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        TransactionMethod.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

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
