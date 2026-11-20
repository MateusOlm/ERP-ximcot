import { UserGateway } from "@/domain/entities/access-module/user/user.gateway";
import { Usecase } from "../usecases";
import { User } from "@/domain/entities/access-module/user/user";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { EncryptPassword } from "@/infrastructure/security/encrypt-password";

export type CreateUserInputDto = {
  username: string;
  document: string;
  email: string;
  telephone: string;
  password: string;
};

export type CreateUserOutputDto = {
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

export class CreateUserUsecase implements Usecase<
  CreateUserInputDto,
  CreateUserOutputDto
> {
  private constructor(
    private userGateway: UserGateway,
    private encryptPassword: EncryptPassword,
  ) {}

  public static create(
    userGateway: UserGateway,
    encryptPassword: EncryptPassword,
  ) {
    return new CreateUserUsecase(userGateway, encryptPassword);
  }

  async execute({
    username,
    document,
    email,
    telephone,
    password,
  }: CreateUserInputDto): Promise<CreateUserOutputDto> {
    const existUser = await this.userGateway.findByUsername(username);

    if (existUser) {
      throw new ResourceAlreadyExistError(
        "Already exists a user with the submitted username",
      );
    }

    const encryptedPassword = await this.encryptPassword.encrypt(password);

    const newUser = User.create(
      undefined,
      username,
      document,
      email,
      telephone,
      encryptedPassword,
      [],
      [],
    );

    await this.userGateway.save(newUser);

    const output = this.presentOutput(newUser);

    return output;
  }

  private presentOutput(user: User): CreateUserOutputDto {
    const output: CreateUserOutputDto = {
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
