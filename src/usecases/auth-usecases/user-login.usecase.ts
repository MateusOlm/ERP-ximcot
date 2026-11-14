import { UserGateway } from "@/domain/entities/access-module/user/user.gateway";
import { Usecase } from "../usecases";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { EncryptPassword } from "@/infrastructure/security/encrypt-password";

export type UserLoginUsecaseInputDto = {
  username: string;
  password: string;
};

export type UserLoginUsecaseOutputDto = {
  username: string;
};

export class UserLoginUsecase implements Usecase<
  UserLoginUsecaseInputDto,
  UserLoginUsecaseOutputDto
> {
  private constructor(
    private readonly useGateway: UserGateway,
    private encryptPassword: EncryptPassword,
  ) {}

  public static create(
    useGateway: UserGateway,
    encryptPassword: EncryptPassword,
  ) {
    return new UserLoginUsecase(useGateway, encryptPassword);
  }

  async execute({
    username,
    password,
  }: UserLoginUsecaseInputDto): Promise<UserLoginUsecaseOutputDto> {
    const existUser = await this.useGateway.findByUsername(username);

    if (!existUser) {
      throw new CredentialInvalidError("Invalid usename or password");
    }

    const encryptedPassword = await this.encryptPassword.encrypt(password);

    const isEqual = await this.encryptPassword.compare(encryptedPassword, existUser.password);

    if (!isEqual) {
      throw new CredentialInvalidError("Invalid usename or password");
    }
    
    return { username };
  }
}
