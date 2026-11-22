import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { OperationGateway } from "@/domain/entities/invoice-module/operation/operation.gateway";
import { Usecase } from "../usecases";
import { Operation } from "@/domain/entities/invoice-module/operation/operation";

export type ListOperationInputDto = void;

export type ListOperationOutputDto = {
  operations: {
    id: string;
    name: string;
    isInput: boolean;
  }[];
};

export class ListOperationUsecase
  implements Usecase<ListOperationInputDto, ListOperationOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private operationGateway: OperationGateway) {}

  public static create(
    operationGateway: OperationGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListOperationUsecase(operationGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    input: ListOperationInputDto,
    authenticatedUsername?: string,
  ): Promise<ListOperationOutputDto> {
    let operations: Operation[];

    let permission: boolean;
    [operations, permission] = await Promise.all([
      this.operationGateway.list(),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Operation.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const output = this.presentOutput(operations);

    return output;
  }

  private presentOutput(operations: Operation[]): ListOperationOutputDto {
    return {
      operations: operations.map((operation) => {
        return {
          id: operation.id,
          name: operation.name,
          isInput: operation.isInput,
        };
      }),
    };
  }
}
