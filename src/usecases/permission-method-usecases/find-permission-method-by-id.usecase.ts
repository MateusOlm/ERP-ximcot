import { PermissionMethodGateway } from "@/domain/entities/permission-method/permission-method.gateway";
import { Usecase } from "../usecases";
import { PermissionMethod } from "@/domain/entities/permission-method/permission-method";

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
