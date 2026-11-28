import { listOrderResponseSchema } from "../../list-response.schemas";
import { getAuthenticatedUsername } from "../../route";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { FastifySchema, RouteGenericInterface } from "fastify";
import { HttpMethod, Route, TypedRouteHandler, RequestAuth } from "../../route";
import {
  ListOrderUsecase,
  ListOrderInputDTO,
} from "@/usecases/order-usecases/list-order.usecase";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

type GetOrdersRouteProps = {
  Body: { auth: RequestAuth };
  Querystring: Omit<ListOrderInputDTO, "branchForeignId">;
} & RouteGenericInterface;

export class GetOrdersRoute implements Route<GetOrdersRouteProps> {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly usecase: ListOrderUsecase,
  ) {}

  public static create(usecase: ListOrderUsecase) {
    return new GetOrdersRoute("/orders", HttpMethod.GET, usecase);
  }

  getHandler(): TypedRouteHandler<GetOrdersRouteProps> {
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
      tags: ["order"],
      summary: "List Order",
      querystring: {
        type: "object",
        additionalProperties: false,
        properties: {
          search: { type: "string" },
          page: { type: "integer", minimum: 1 },
          size: { type: "integer", minimum: 1, maximum: 100 },
          limit: { type: "integer", minimum: 1, maximum: 100 },
          orderNumber: { type: "integer" },
          clientForeignId: { type: "string" },
          sellerForeignId: { type: "string" },
          operationForeignId: { type: "string" },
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
        "200": listOrderResponseSchema,
      },
    };
  }
}
