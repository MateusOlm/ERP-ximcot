import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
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

export class CreateTransactionMethodUsecase
  implements
    Usecase<CreateTransactionMethodInputDto, CreateTransactionMethodOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private transactionMethodGateway: TransactionMethodGateway,
  ) {}

  public static create(
    transactionMethodGateway: TransactionMethodGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new CreateTransactionMethodUsecase(
      transactionMethodGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { name, isIncome, isNegative }: CreateTransactionMethodInputDto,
    authenticatedUsername?: string,
  ): Promise<CreateTransactionMethodOutputDto> {
    const newTransactionMethod = TransactionMethod.create(
      undefined,
      name,
      isIncome,
      isNegative,
    );

    const [permission] = await Promise.all([
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        TransactionMethod.moduleName,
        "POST",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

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
