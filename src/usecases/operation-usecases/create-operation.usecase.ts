import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { OperationGateway } from "@/domain/entities/invoice-module/operation/operation.gateway";
import { Usecase } from "../usecases";
import { Operation } from "@/domain/entities/invoice-module/operation/operation";

export type CreateOperationInputDto = {
  name: string;
  isInput: boolean;
};

export type CreateOperationOutputDto = {
  id: string;
  name: string;
  isInput: boolean;
};

export class CreateOperationUsecase
  implements Usecase<CreateOperationInputDto, CreateOperationOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private operationGateway: OperationGateway) {}

  public static create(
    operationGateway: OperationGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new CreateOperationUsecase(operationGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { name, isInput }: CreateOperationInputDto,
    authenticatedUsername?: string,
  ): Promise<CreateOperationOutputDto> {
    const newOperation = Operation.create(undefined, name, isInput);

    const [permission] = await Promise.all([
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Operation.moduleName,
        "POST",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    await this.operationGateway.save(newOperation);

    const output = this.presentOutput(newOperation);

    return output;
  }

  private presentOutput(operation: Operation): CreateOperationOutputDto {
    const output: CreateOperationOutputDto = {
      id: operation.id,
      name: operation.name,
      isInput: operation.isInput,
    };

    return output;
  }
}
