import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { PermissionMethodGateway } from "@/domain/entities/access-module/permission-method/permission-method.gateway";
import { Usecase } from "../usecases";
import { PermissionMethod } from "@/domain/entities/access-module/permission-method/permission-method";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindPermissionMethodByIdInputDTO = {
  id: string;
};

export type FindPermissionMethodByIdOutputDTO = {
  id: string;
  method: string;
};

export class FindPermissionMethodByIdUseCase
  implements
    Usecase<FindPermissionMethodByIdInputDTO, FindPermissionMethodByIdOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly permissionMethodGateway: PermissionMethodGateway,
  ) {}

  public static create(
    permissionMethodGateway: PermissionMethodGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindPermissionMethodByIdUseCase(
      permissionMethodGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { id }: FindPermissionMethodByIdInputDTO,
    authenticatedUsername?: string,
  ): Promise<FindPermissionMethodByIdOutputDTO> {
    let permissionMethod: PermissionMethod;

    let permission: boolean;
    [permissionMethod, permission] = await Promise.all([
      this.permissionMethodGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        PermissionMethod.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!permissionMethod) {
      throw new ResourceNotFoundError(
        "Not found a permission method with submitted id",
      );
    }

    const output = this.presentOutput(permissionMethod);

    return output;
  }

  private presentOutput(
    permissionMethod: PermissionMethod,
  ): FindPermissionMethodByIdOutputDTO {
    const output: FindPermissionMethodByIdOutputDTO = {
      id: permissionMethod.id,
      method: permissionMethod.method,
    };

    return output;
  }
}
