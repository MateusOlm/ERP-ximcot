import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { UserSessionInfoUsecase } from "@/usecases/auth-usecases/user-session-info.usecase";
import { FastifySchema, RouteGenericInterface } from "fastify";
import {
  getAuthenticatedUsername,
  HttpMethod,
  Route,
  TypedRouteHandler,
} from "../route";

type UserSessionInfoRouteProps = RouteGenericInterface;

export class UserSessionInfoRoute
  implements Route<UserSessionInfoRouteProps>
{
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly usecase: UserSessionInfoUsecase,
  ) {}

  public static create(usecase: UserSessionInfoUsecase) {
    return new UserSessionInfoRoute("/me", HttpMethod.GET, usecase);
  }

  getHandler(): TypedRouteHandler<UserSessionInfoRouteProps> {
    return async (request, reply) => {
      try {
        const username = getAuthenticatedUsername(request.body);
        const sessionInfo = await this.usecase.execute({ username });

        return reply.status(200).send(sessionInfo);
      } catch (error) {
        if (error instanceof ResourceNotFoundError) {
          return reply.status(404).send({ message: error.message });
        }

        request.log.error({ err: error }, "Route execution failed");
        return reply.status(500).send({ message: "Internal server error" });
      }
    };
  }

  getPath(): string {
    return this.path;
  }

  getMethod(): HttpMethod {
    return this.method;
  }

  getDocs(): FastifySchema {
    return {
      tags: ["auth"],
      summary: "Obter informações da sessão do usuário autenticado",
      response: {
        200: {
          type: "object",
          additionalProperties: false,
          required: ["username", "permissions", "employments"],
          properties: {
            username: { type: "string" },
            permissions: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: false,
                required: ["isEnable", "module", "permissionMethod"],
                properties: {
                  isEnable: { type: "boolean" },
                  module: {
                    type: "object",
                    additionalProperties: false,
                    required: ["id", "applicationModule"],
                    properties: {
                      id: { type: "string" },
                      applicationModule: { type: "string" },
                    },
                  },
                  permissionMethod: {
                    type: "object",
                    additionalProperties: false,
                    required: ["id", "method"],
                    properties: {
                      id: { type: "string" },
                      method: { type: "string" },
                    },
                  },
                },
              },
            },
            employments: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: false,
                required: ["isEnable", "branch"],
                properties: {
                  isEnable: { type: "boolean" },
                  branch: {
                    type: "object",
                    additionalProperties: false,
                    required: ["id", "name"],
                    properties: {
                      id: { type: "string" },
                      name: { type: "string" },
                    },
                  },
                },
              },
            },
          },
        },
        401: {
          type: "object",
          properties: { message: { type: "string" } },
          required: ["message"],
        },
        404: {
          type: "object",
          properties: { message: { type: "string" } },
          required: ["message"],
        },
        500: {
          type: "object",
          properties: { message: { type: "string" } },
          required: ["message"],
        },
      },
    };
  }
}
