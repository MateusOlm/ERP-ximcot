import { FastifySchema, RouteGenericInterface } from "fastify";
import { HttpMethod, Route, TypedRouteHandler } from "../route";
import { UserLoginUsecase, UserLoginUsecaseInputDto } from "@/usecases/auth-usecases/user-login.usecase";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

type SignInRouteProps = {
  Body: UserLoginUsecaseInputDto;
} & RouteGenericInterface;

export class SignInRoute implements Route<SignInRouteProps> {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly userLoginUsecase: UserLoginUsecase,
  ) {}

  public static create(userLoginUsecase: UserLoginUsecase) {
    return new SignInRoute("/sign-in", HttpMethod.POST, userLoginUsecase);
  }

  getHandler(): TypedRouteHandler<SignInRouteProps> {
    return async (request, reply) => {
      try {
        const { username, password } = request.body;
        const user = await this.userLoginUsecase.execute({ username, password });
        const token = await reply.jwtSign({ username: user.username }, { expiresIn: "8h" });
        return reply.status(200).setCookie("token", token, {
          httpOnly: true,
          secure:
            process.env.COOKIE_SECURE === undefined
              ? process.env.NODE_ENV === "production"
              : process.env.COOKIE_SECURE === "true",
          sameSite: "lax",
          path: "/",
          maxAge: 8 * 60 * 60,
        }).send({ username: user.username });
      } catch (error) {
        if (error instanceof CredentialInvalidError) {
          return reply.status(401).send({ message: error.message });
        }
        if (error instanceof ResourceNotFoundError) {
          return reply.status(404).send({ message: error.message });
        }
        if (error instanceof ResourceAlreadyExistError) {
          return reply.status(409).send({ message: error.message });
        }
        if (error instanceof IllegalOperationError || error instanceof RangeError) {
          return reply.status(400).send({ message: error.message });
        }
        request.log.error({ err: error }, "Route execution failed");
        return reply.status(500).send({ message: "Internal server error" });
      }
    };
  }

  getPath(): string { return this.path; }
  getMethod(): HttpMethod { return this.method; }
  getDocs(): FastifySchema {
    return {
      tags: ["auth"],
      summary: "Autenticar usuário e definir o cookie de sessão",
      body: {
        type: "object",
        additionalProperties: false,
        required: ["username", "password"],
        properties: {
          username: { type: "string", minLength: 1 },
          password: { type: "string", minLength: 1 },
        },
      },
      response: {
        400: { type: "object", properties: { message: { type: "string" } }, required: ["message"] },
        401: { type: "object", properties: { message: { type: "string" } }, required: ["message"] },
        404: { type: "object", properties: { message: { type: "string" } }, required: ["message"] },
        409: { type: "object", properties: { message: { type: "string" } }, required: ["message"] },
        500: { type: "object", properties: { message: { type: "string" } }, required: ["message"] },
        200: {
          type: "object",
          required: ["username"],
          properties: { username: { type: "string" } },
        },
      },
    };
  }
}
