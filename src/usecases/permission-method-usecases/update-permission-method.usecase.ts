import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { PermissionMethodGateway } from "@/domain/entities/access-module/permission-method/permission-method.gateway";
import { Usecase } from "../usecases";
import { PermissionMethod } from "@/domain/entities/access-module/permission-method/permission-method";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdatePermissionMethodInputDTO = {
  id: string;
  method: string;
};

export type UpdatePermissionMethodOutputDTO = {
  id: string;
  method: string;
};

export class UpdatePermissionMethodUsecase
  implements
    Usecase<UpdatePermissionMethodInputDTO, UpdatePermissionMethodOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly permissionMethodGateway: PermissionMethodGateway,
  ) {}

  public static create(
    permissionMethodGateway: PermissionMethodGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdatePermissionMethodUsecase(permissionMethodGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { id, method }: UpdatePermissionMethodInputDTO,
    authenticatedUsername?: string,
  ): Promise<UpdatePermissionMethodOutputDTO> {
    const [existPermissionMethod, permission] = await Promise.all([
      this.permissionMethodGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        PermissionMethod.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!existPermissionMethod) {
      throw new ResourceNotFoundError(
        "Not found a permission method with submitted id",
      );
    }

    const updatedPermissionMethod = PermissionMethod.create(id, method);

    await this.permissionMethodGateway.update(updatedPermissionMethod);

    const output = this.presentOutput(updatedPermissionMethod);

    return output;
  }

  private presentOutput(
    permissionMethod: PermissionMethod,
  ): UpdatePermissionMethodOutputDTO {
    const output: UpdatePermissionMethodOutputDTO = {
      id: permissionMethod.id,
      method: permissionMethod.method,
    };

    return output;
  }
}
