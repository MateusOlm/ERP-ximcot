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

export class CreatePermissionMethodUsecase implements Usecase<
  CreatePermissionMethodInputDTO,
  CreatePermissionMethodOutputDTO
> {
  private constructor(
    private readonly permissionMethodGateway: PermissionMethodGateway,
  ) {}

  public static create(permissionMethodGateway: PermissionMethodGateway) {
    return new CreatePermissionMethodUsecase(permissionMethodGateway);
  }

  public async execute({
    method,
  }: CreatePermissionMethodInputDTO): Promise<CreatePermissionMethodOutputDTO> {
    const newPermissionMethod = PermissionMethod.create(undefined, method);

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
