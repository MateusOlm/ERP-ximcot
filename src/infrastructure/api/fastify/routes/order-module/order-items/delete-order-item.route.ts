import { getAuthenticatedUsername } from "../../route";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { FastifySchema, RouteGenericInterface } from "fastify";
import { HttpMethod, Route, TypedRouteHandler } from "../../route";
import {
  DeleteOrderItemUsecase,
  DeleteOrderItemInputDTO,
} from "@/usecases/order-item-usescases/delete-order-item.usecase";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

type DeleteOrderItemRouteProps = {
  Params: DeleteOrderItemInputDTO;
} & RouteGenericInterface;

export class DeleteOrderItemRoute implements Route<DeleteOrderItemRouteProps> {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly usecase: DeleteOrderItemUsecase,
  ) {}

  public static create(usecase: DeleteOrderItemUsecase) {
    return new DeleteOrderItemRoute(
      "/order-items/:id",
      HttpMethod.DELETE,
      usecase,
    );
  }

  getHandler(): TypedRouteHandler<DeleteOrderItemRouteProps> {
    return async (request, reply) => {
      try {
        await this.usecase.execute(
          request.params,
          getAuthenticatedUsername(request.body),
        );
        return reply.status(204).send();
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
      tags: ["order-item"],
      summary: "Delete Order Item",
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
        204: { type: "null", description: "Item deleted successfully" },
      },
    };
  }
}
