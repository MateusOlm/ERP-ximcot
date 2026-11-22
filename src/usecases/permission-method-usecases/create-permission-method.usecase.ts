import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { PermissionMethodGateway } from "@/domain/entities/access-module/permission-method/permission-method.gateway";
import { Usecase } from "../usecases";
import { PermissionMethod } from "@/domain/entities/access-module/permission-method/permission-method";

export type CreatePermissionMethodInputDTO = {
  method: string;
};

export type CreatePermissionMethodOutputDTO = {
  id: string;
  method: string;
};

export class CreatePermissionMethodUsecase
  implements
    Usecase<CreatePermissionMethodInputDTO, CreatePermissionMethodOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly permissionMethodGateway: PermissionMethodGateway,
  ) {}

  public static create(
    permissionMethodGateway: PermissionMethodGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new CreatePermissionMethodUsecase(permissionMethodGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { method }: CreatePermissionMethodInputDTO,
    authenticatedUsername?: string,
  ): Promise<CreatePermissionMethodOutputDTO> {
    const newPermissionMethod = PermissionMethod.create(undefined, method);

    const [permission] = await Promise.all([
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        PermissionMethod.moduleName,
        "POST",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    await this.permissionMethodGateway.save(newPermissionMethod);

    const output = this.presentOutput(newPermissionMethod);

    return output;
  }

  private presentOutput(
    permissionMethod: PermissionMethod,
  ): CreatePermissionMethodOutputDTO {
    const output: CreatePermissionMethodOutputDTO = {
      id: permissionMethod.id,
      method: permissionMethod.method,
    };

    return output;
  }
}
