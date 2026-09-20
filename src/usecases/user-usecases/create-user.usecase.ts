import { UserGateway } from "@/domain/entities/user/user.gateway";
import { Usecase } from "../usecases";
import { User } from "@/domain/entities/user/user";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";

export type CreateUserInputDto = {
  username: string;
  document: string;
  email: string;
  telephone: string;
  password: string;
};

export type CreateUserOutputDto = {
  username: string;
  document: string;
  email: string;
  telephone: string;
};

export class CreateUserUsecase implements Usecase<
  CreateUserInputDto,
  CreateUserOutputDto
> {
  private constructor(private userGateway: UserGateway) {}

  public static create(userGateway: UserGateway) {
    return new CreateUserUsecase(userGateway);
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

    const newUser = User.create(
      undefined,
      username,
      document,
      email,
      telephone,
      password,
    );

    await this.userGateway.save(newUser);

    const output = this.presentOutput(newUser);

    return output;
  }

  private presentOutput(user: User): CreateUserOutputDto {
    const output: CreateUserOutputDto = {
      username: user.username,
      document: user.document,
      email: user.email,
      telephone: user.telephone,
    };

    return output;
  }
}
