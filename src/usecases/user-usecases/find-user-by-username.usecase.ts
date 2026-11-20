import { UserGateway } from "@/domain/entities/access-module/user/user.gateway";
import { Usecase } from "../usecases";
import { User } from "@/domain/entities/access-module/user/user";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindUserByUsernameInputDto = {
  username: string;
};

export type FindUserByUsernameOutputDto = {
  id: string;
  username: string;
  document: string;
  email: string;
  telephone: string;
  permissions: {
    isEnable: boolean;
    module: {
      id: string;
      applicationModule: string;
    };
    permissionMethod: {
      id: string;
      method: string;
    };
  }[];
  employments: {
    isEnable: boolean;
    company: {
      id: string;
      name: string;
      root: string;
    };
  }[];
};

export class FindUserByUsernameUsecase implements Usecase<
  FindUserByUsernameInputDto,
  FindUserByUsernameOutputDto
> {
  private constructor(private userGateway: UserGateway) {}

  public static create(userGateway: UserGateway) {
    return new FindUserByUsernameUsecase(userGateway);
  }

  async execute({
    username,
  }: FindUserByUsernameInputDto): Promise<FindUserByUsernameOutputDto> {
    let user: User;

    user = await this.userGateway.findByUsername(username);

    if (!user) {
      throw new ResourceNotFoundError("Not found a user with submitted username");
    }

    const output = this.presentOutput(user);

    return output;
  }

  private presentOutput(user: User): FindUserByUsernameOutputDto {

    const output: FindUserByUsernameOutputDto = {
      id: user.id,
      username: user.username,
      document: user.document,
      email: user.email,
      telephone: user.telephone,
      permissions: user.permissions.map((permission) => {
        return {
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
      }),
      employments: user.employments.map((employment) => {
        return {
          isEnable: employment.isEnable,
          company: {
            id: employment.company.id,
            name: employment.company.name,
            root: employment.company.root,
          },
        };
      }),
    };

    return output;
  }

  async executeById({ id }: { id: string }): Promise<FindUserByUsernameOutputDto> {
    const user = (await this.userGateway.list()).find(user => user.id === id);
    if (!user) throw new ResourceNotFoundError("Not found a user with submitted id");
    return this.presentOutput(user);
  }
}
