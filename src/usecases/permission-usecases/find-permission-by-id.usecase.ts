import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { Usecase } from "../usecases";
import { Permission } from "@/domain/entities/access-module/permission/permission";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindPermissionByIdInputDTO = {
  userForeignId: string;
  moduleForeignId: string;
  permissionMethodForeignId: string;
};

export type FindPermissionByIdOutputDTO = {
  userForeignId: string;
  isEnable: boolean;
  module: {
    id: string;
    applicationModule: string;
  };
  permissionMethod: {
    id: string;
    method: string;
  };
};

export class FindPermissionUsecase implements Usecase<
  FindPermissionByIdInputDTO,
  FindPermissionByIdOutputDTO
> {
  private constructor(private readonly permissionGateway: PermissionGateway) {}

  public static create(permissionGateway: PermissionGateway) {
    return new FindPermissionUsecase(permissionGateway);
  }

  public async execute({
    userForeignId,
    moduleForeignId,
    permissionMethodForeignId,
  }: FindPermissionByIdInputDTO): Promise<FindPermissionByIdOutputDTO> {
    let permission: Permission;

    permission = await this.permissionGateway.findByForeignIds(
      userForeignId,
      moduleForeignId,
      permissionMethodForeignId,
    );

    if (!permission) {
      throw new ResourceNotFoundError("Not found a user with submitted permission");
    }

    const output = this.presentOutput(permission);

    return output;
  }

  private presentOutput(permission: Permission): FindPermissionByIdOutputDTO {
    const output: FindPermissionByIdOutputDTO = {
      userForeignId: permission.userForeignId,
      isEnable: permission.isEnable,
      module: {
        id: permission.module.id,
        applicationModule: permission.module.applicationModule,
      },
      permissionMethod: {
        id: permission.permissionMethod.id,
        method: permission.permissionMethod.method,
      },
    };

    return output;
  }
}
