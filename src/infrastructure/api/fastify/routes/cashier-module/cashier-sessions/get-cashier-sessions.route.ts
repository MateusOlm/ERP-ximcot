import { getAuthenticatedUsername } from "../../route";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { FastifySchema, RouteGenericInterface } from "fastify";
import { HttpMethod, Route, TypedRouteHandler, RequestAuth } from "../../route";
import {
  ListCashierSessionUsecase,
  ListCashierSessionInputDto,
} from "@/usecases/cashier-session-usecases/list-cashier-session.usecase";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { listCashierSessionResponseSchema } from "../../list-response.schemas";

type GetCashierSessionsRouteProps = {
  Body: { auth: RequestAuth };
  Querystring: Omit<ListCashierSessionInputDto, "branchForeignId">;
} & RouteGenericInterface;

export class GetCashierSessionsRoute implements Route<GetCashierSessionsRouteProps> {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly usecase: ListCashierSessionUsecase,
  ) {}

  public static create(usecase: ListCashierSessionUsecase) {
    return new GetCashierSessionsRoute(
      "/cashier-sessions",
      HttpMethod.GET,
      usecase,
    );
  }

  getHandler(): TypedRouteHandler<GetCashierSessionsRouteProps> {
    return async (request, reply) => {
      try {
        const usecaseResponse = await this.usecase.execute(
          {
            ...(request.query as object),
            branchForeignId: request.body.auth.branchId,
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
      summary: "List Cashier Session",
      querystring: {
        type: "object",
        additionalProperties: false,
        properties: {
          search: { type: "string" },
          page: { type: "integer", minimum: 1 },
          size: { type: "integer", minimum: 1, maximum: 100 },
          limit: { type: "integer", minimum: 1, maximum: 100 },
          isOpen: { type: "boolean" },
          dateFrom: { type: "string", format: "date-time" },
          dateTo: { type: "string", format: "date-time" },
        },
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
        "200": listCashierSessionResponseSchema,
      },
    };
  }
}
