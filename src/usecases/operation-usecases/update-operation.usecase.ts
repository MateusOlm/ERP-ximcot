import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { OperationGateway } from "@/domain/entities/invoice-module/operation/operation.gateway";
import { Usecase } from "../usecases";
import { Operation } from "@/domain/entities/invoice-module/operation/operation";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdateOperationInputDto = {
  id: string;
  name: string;
  isInput: boolean;
};

export type UpdateOperationOutputDto = {
  id: string;
  name: string;
  isInput: boolean;
};

export class UpdateOperationUsecase
  implements Usecase<UpdateOperationInputDto, UpdateOperationOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private operationGateway: OperationGateway) {}

  public static create(
    operationGateway: OperationGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdateOperationUsecase(operationGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { id, name, isInput }: UpdateOperationInputDto,
    authenticatedUsername?: string,
  ): Promise<UpdateOperationOutputDto> {
    const [existOperation, permission] = await Promise.all([
      this.operationGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Operation.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!existOperation) {
      throw new ResourceNotFoundError(
        "Not found an operation with submitted id",
      );
    }

    const newOperation = Operation.create(id, name, isInput);

    await this.operationGateway.save(newOperation);

    const output = this.presentOutput(newOperation);

    return output;
  }

  private presentOutput(operation: Operation): UpdateOperationOutputDto {
    const output: UpdateOperationOutputDto = {
      id: operation.id,
      name: operation.name,
      isInput: operation.isInput,
    };

    return output;
  }
}
