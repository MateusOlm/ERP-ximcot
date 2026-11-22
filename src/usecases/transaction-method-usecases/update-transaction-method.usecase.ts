import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { TransactionMethodGateway } from "@/domain/entities/cashier-module/transaction-method/transaction-method.gateway";
import { Usecase } from "../usecases";
import { TransactionMethod } from "@/domain/entities/cashier-module/transaction-method/transaction-method";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdateTransactionMethodInputDto = {
  id: string;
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

export class UpdateTransactionMethodUsecase
  implements
    Usecase<UpdateTransactionMethodInputDto, UpdateTransactionMethodOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private transactionMethodGateway: TransactionMethodGateway,
  ) {}

  public static create(
    transactionMethodGateway: TransactionMethodGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdateTransactionMethodUsecase(
      transactionMethodGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { id, name, isIncome, isNegative }: UpdateTransactionMethodInputDto,
    authenticatedUsername?: string,
  ): Promise<UpdateTransactionMethodOutputDto> {
    const existTransactionMethod = this.transactionMethodGateway.findById(id);

    if (!existTransactionMethod) {
      throw new ResourceNotFoundError(
        "Not found a transaction method with submitted id",
      );
    }

    const updateTransactionMethod = TransactionMethod.create(
      id,
      name,
      isIncome,
      isNegative,
    );

    const [permission] = await Promise.all([
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        TransactionMethod.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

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
