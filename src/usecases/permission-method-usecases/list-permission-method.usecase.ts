import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { PermissionMethodGateway } from "@/domain/entities/access-module/permission-method/permission-method.gateway";
import { Usecase } from "../usecases";
import { PermissionMethod } from "@/domain/entities/access-module/permission-method/permission-method";

export type ListPermissionMethodInputDTO = void;

export type ListPermissionMethodOutputDTO = {
  permissionMethods: { id: string; method: string }[];
};

export class ListPermissionMethodUsecase
  implements
    Usecase<ListPermissionMethodInputDTO, ListPermissionMethodOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly permissionMethodGateway: PermissionMethodGateway,
  ) {}

  public static create(
    permissionMethodGateway: PermissionMethodGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListPermissionMethodUsecase(permissionMethodGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    input: void,
    authenticatedUsername?: string,
  ): Promise<ListPermissionMethodOutputDTO> {
    let permissionMethods: PermissionMethod[];

    let permission: boolean;
    [permissionMethods, permission] = await Promise.all([
      this.permissionMethodGateway.list(),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        PermissionMethod.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const output = this.presentOutput(permissionMethods);

    return output;
  }

  private presentOutput(
    permissionMethods: PermissionMethod[],
  ): ListPermissionMethodOutputDTO {
    return {
      permissionMethods: permissionMethods.map((permission) => {
        return {
          id: permission.id,
          method: permission.method,
        };
      }),
    };
  }
}
