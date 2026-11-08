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

export class FindPermissionMethodByIdUseCase implements Usecase<
  FindPermissionMethodByIdInputDTO,
  FindPermissionMethodByIdOutputDTO
> {
  private constructor(
    private readonly permissionMethodGateway: PermissionMethodGateway,
  ) {}

  public static create(permissionMethodGateway: PermissionMethodGateway) {
    return new FindPermissionMethodByIdUseCase(permissionMethodGateway);
  }

  public async execute({
    id,
  }: FindPermissionMethodByIdInputDTO): Promise<FindPermissionMethodByIdOutputDTO> {
    let permissionMethod: PermissionMethod;

    permissionMethod = await this.permissionMethodGateway.findById(id);

    if (!permissionMethod) {
      throw new ResourceNotFoundError("Not found a permission method with submitted id");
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
