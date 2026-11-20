import { UserGateway } from "@/domain/entities/access-module/user/user.gateway";
import { Usecase } from "../usecases";
import { User } from "@/domain/entities/access-module/user/user";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { EncryptPassword } from "@/infrastructure/security/encrypt-password";

export type UpdateUserInputDto = {
  id: string;
  username: string;
  document: string;
  email: string;
  telephone: string;
  password: string;
};

export type UpdateUserOutputDto = {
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

export class UpdateUserUsecase implements Usecase<
  UpdateUserInputDto,
  UpdateUserOutputDto
> {
  private constructor(
    private userGateway: UserGateway,
    private encryptPassword: EncryptPassword,
  ) {}

  public static create(
    userGateway: UserGateway,
    encryptPassword: EncryptPassword,
  ) {
    return new UpdateUserUsecase(userGateway, encryptPassword);
  }

  async execute({
    id,
    username,
    document,
    email,
    telephone,
    password,
  }: UpdateUserInputDto): Promise<UpdateUserOutputDto> {
    const existUser = (await this.userGateway.list()).find(user => user.id === id);

    if (!existUser) {
      throw new ResourceNotFoundError(
        "Not found a user with submitted username",
      );
    }

    const encryptedPassword = password ? await this.encryptPassword.encrypt(password) : existUser.password;

    const updatedUser = User.create(
      id,
      username,
      document,
      email,
      telephone,
      encryptedPassword,
      existUser.permissions,
      existUser.employments,
    );

    await this.userGateway.update(updatedUser);

    const output = this.presentOutput(updatedUser);

    return output;
  }

  private presentOutput(user: User): UpdateUserOutputDto {
    const output: UpdateUserOutputDto = {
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
}
