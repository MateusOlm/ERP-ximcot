import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { OperationGateway } from "@/domain/entities/invoice-module/operation/operation.gateway";
import { Usecase } from "../usecases";
import { Operation } from "@/domain/entities/invoice-module/operation/operation";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindOperationByIdInputDto = {
  id: string;
};

export type FindOperationByIdOutputDto = {
  id: string;
  name: string;
  isInput: boolean;
};

export class FindOperationByIdUsecase
  implements Usecase<FindOperationByIdInputDto, FindOperationByIdOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private operationGateway: OperationGateway) {}

  public static create(
    operationGateway: OperationGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindOperationByIdUsecase(operationGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { id }: FindOperationByIdInputDto,
    authenticatedUsername?: string,
  ): Promise<FindOperationByIdOutputDto> {
    let operation: Operation;

    let permission: boolean;
    [operation, permission] = await Promise.all([
      this.operationGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Operation.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!operation) {
      throw new ResourceNotFoundError(
        "Not found an operation with submitted id",
      );
    }

    const output = this.presentOutput(operation);

    return output;
  }

  private presentOutput(operation: Operation): FindOperationByIdOutputDto {
    const output: FindOperationByIdOutputDto = {
      id: operation.id,
      name: operation.name,
      isInput: operation.isInput,
    };

    return output;
  }
}
