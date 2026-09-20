import { UserGateway } from "@/domain/entities/user/user.gateway";
import { Usecase } from "../usecases";
import { User } from "@/domain/entities/user/user";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdateUserInputDto = {
  id: string;
  username: string;
  document: string;
  email: string;
  telephone: string;
  password: string;
};

export type UpdateUserOutputDto = {
  username: string;
  document: string;
  email: string;
  telephone: string;
};

export class UpdateUserUsecase implements Usecase<
  UpdateUserInputDto,
  UpdateUserOutputDto
> {
  private constructor(private userGateway: UserGateway) {}

  public static create(userGateway: UserGateway) {
    return new UpdateUserUsecase(userGateway);
  }

  async execute({
    id,
    username,
    document,
    email,
    telephone,
    password,
  }: UpdateUserInputDto): Promise<UpdateUserOutputDto> {
    const existUser = await this.userGateway.findByUsername(username);

    if (!existUser) {
      throw new ResourceNotFoundError(
        "Not found a user with submitted username",
      );
    }

    const updatedUser = User.create(
      id,
      username,
      document,
      email,
      telephone,
      password,
    );

    await this.userGateway.save(updatedUser);

    const output = this.presentOutput(updatedUser);

    return output;
  }

  private presentOutput(user: User): UpdateUserOutputDto {
    const output: UpdateUserOutputDto = {
      username: user.username,
      document: user.document,
      email: user.email,
      telephone: user.telephone,
    };

    return output;
  }
}
