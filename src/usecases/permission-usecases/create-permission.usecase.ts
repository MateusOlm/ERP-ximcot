import { PermissionGateway } from "@/domain/entities/permission/permission.gateway";
import { Usecase } from "../usecases";
import { Permission } from "@/domain/entities/permission/permission";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";

export type CreatePermissionInputDTO = {
  userForeignId: string;
  moduleForeignId: string;
  permissionMethodForeignId: string;
  isEnable: boolean;
};

export type CreatePermissionOutputDTO = {
  userForeignId: string;
  moduleForeignId: string;
  permissionMethodForeignId: string;
  isEnable: boolean;
};

export class CreatePermissionUsecase implements Usecase<
  CreatePermissionInputDTO,
  CreatePermissionOutputDTO
> {
  private constructor(private readonly permissionGateway: PermissionGateway) {}

  public static create(permissionGateway: PermissionGateway) {
    return new CreatePermissionUsecase(permissionGateway);
  }

  public async execute({
    userForeignId,
    moduleForeignId,
    permissionMethodForeignId,
    isEnable,
  }: CreatePermissionInputDTO): Promise<CreatePermissionOutputDTO> {
    const existPermission = await this.permissionGateway.findByForeignIds(
      userForeignId,
      moduleForeignId,
      permissionMethodForeignId,
    );

    if (existPermission) {
      throw new ResourceAlreadyExistError("Already exists a user with the submitted permission");
    }

    const newPermission = Permission.create(
      userForeignId,
      moduleForeignId,
      permissionMethodForeignId,
      isEnable,
    );

    await this.permissionGateway.save(newPermission);

    const output = this.presentOutput(newPermission);

    return output;
  }

  private presentOutput(permission: Permission): CreatePermissionOutputDTO {
    const output: CreatePermissionOutputDTO = {
      userForeignId: permission.userForeignId,
      moduleForeignId: permission.moduleForeignId,
      permissionMethodForeignId: permission.permissionMethodForeignId,
      isEnable: permission.isEnable,
    };

    return output;
  }
}
