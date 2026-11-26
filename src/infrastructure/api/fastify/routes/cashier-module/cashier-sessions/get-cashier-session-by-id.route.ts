import { getAuthenticatedUsername } from "../../route";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { FastifySchema, RouteGenericInterface } from "fastify";
import { HttpMethod, Route, TypedRouteHandler, RequestAuth } from "../../route";
import {
  FindCashierSessionByIdUsecase,
  FindCashierSessionByIdInputDto,
} from "@/usecases/cashier-session-usecases/find-cashier-session-by-id.usecase";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { findCashierSessionByIdResponseSchema } from "../../list-response.schemas";

type GetCashierSessionByIdRouteProps = {
  Body: { auth: RequestAuth };
  Params: Pick<FindCashierSessionByIdInputDto, "id">;
  Querystring: Omit<
    FindCashierSessionByIdInputDto,
    "id" | "branchForeignId" | "username"
  >;
} & RouteGenericInterface;

export class GetCashierSessionByIdRoute implements Route<GetCashierSessionByIdRouteProps> {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly usecase: FindCashierSessionByIdUsecase,
  ) {}

  public static create(usecase: FindCashierSessionByIdUsecase) {
    return new GetCashierSessionByIdRoute(
      "/cashier-sessions/:id",
      HttpMethod.GET,
      usecase,
    );
  }

  getHandler(): TypedRouteHandler<GetCashierSessionByIdRouteProps> {
    return async (request, reply) => {
      try {
        const usecaseResponse = await this.usecase.execute(
          {
            ...(request.query as object),
            ...request.params,
            branchForeignId: request.body.auth.branchId,
            username: request.body.auth.username,
          },
          getAuthenticatedUsername(request.body),
        );
        return reply.status(200).send(usecaseResponse);
      } catch (error) {
        if (error instanceof PermissionDenied) {
          return reply.status(403).send({ message: error.message });
        }
        if (error instanceof CredentialInvalidError) {
          return reply.status(401).send({ message: error.message });
        }
        if (error instanceof ResourceNotFoundError) {
          return reply.status(404).send({ message: error.message });
        }
        if (error instanceof ResourceAlreadyExistError) {
          return reply.status(409).send({ message: error.message });
        }
        if (
          error instanceof IllegalOperationError ||
          error instanceof RangeError
        ) {
          return reply.status(400).send({ message: error.message });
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
      tags: ["cashier-session"],
      summary: "Find Cashier Session By Id",
      params: {
        type: "object",
        additionalProperties: false,
        properties: {
          id: {
            type: "string",
          },
        },
        required: ["id"],
      },
      querystring: {
        type: "object",
        additionalProperties: false,
        properties: {},
        required: [],
      },
      response: {
        403: {
          type: "object",
          properties: { message: { type: "string" } },
          required: ["message"],
        },
        400: {
          type: "object",
          properties: { message: { type: "string" } },
          required: ["message"],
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
        409: {
          type: "object",
          properties: { message: { type: "string" } },
          required: ["message"],
        },
        500: {
          type: "object",
          properties: { message: { type: "string" } },
          required: ["message"],
        },
        "200": findCashierSessionByIdResponseSchema,
      },
    };
  }
}
