import { UserGateway } from "@/domain/entities/access-module/user/user.gateway";
import { Usecase } from "../usecases";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { User } from "@/domain/entities/access-module/user/user";

export type UserSessionInfoUsecaseInputDto = {
  username: string;
};

export type UserSessionInfoUsecaseOutputDto = {
  username: string;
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
    branch: {
      id: string;
      name: string;
    };
  }[];
};

export class UserSessionInfoUsecase implements Usecase<
  UserSessionInfoUsecaseInputDto,
  UserSessionInfoUsecaseOutputDto
> {
  private constructor(private readonly userGateway: UserGateway) {}

  public static create(userGateway: UserGateway) {
    return new UserSessionInfoUsecase(userGateway);
  }

  async execute({
    username,
  }: UserSessionInfoUsecaseInputDto): Promise<UserSessionInfoUsecaseOutputDto> {
    const user = await this.userGateway.findByUsername(username);

    if (!user) {
      throw new ResourceNotFoundError("Not found a user");
    }

    const output = this.presenteOutput(user);

    return output;
  }

  private presenteOutput(user: User) {
    const output: UserSessionInfoUsecaseOutputDto = {
      username: user.username,
      permissions: user.permissions.map((permission) => {
        return {
          module: {
            id: permission.module.id,
            applicationModule: permission.module.applicationModule,
          },
          isEnable: permission.isEnable,
          permissionMethod: {
            id: permission.permissionMethod.id,
            method: permission.permissionMethod.method,
          },
        };
      }),

      employments: user.employments.map((employment) => {
        return {
          branch: {
            id: employment.branch.id,
            name: employment.branch.name,
          },
          isEnable: employment.isEnable,
        };
      }),
    };

    return output;
  }
}
