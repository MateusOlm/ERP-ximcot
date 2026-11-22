import { getAuthenticatedUsername } from "../../route";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { FastifySchema, RouteGenericInterface } from "fastify";
import { HttpMethod, RequestAuth, Route, TypedRouteHandler } from "../../route";
import {
  CreateOrderItemUsecase,
  CreateOrderItemInputDTO,
} from "@/usecases/order-item-usescases/create-order-item.usecase";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

type CreateOrderItemRouteProps = {
  Body: { auth: RequestAuth } & Omit<
    CreateOrderItemInputDTO,
    "branchForeignId"
  >;
} & RouteGenericInterface;

export class CreateOrderItemRoute implements Route<CreateOrderItemRouteProps> {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly usecase: CreateOrderItemUsecase,
  ) {}

  public static create(usecase: CreateOrderItemUsecase) {
    return new CreateOrderItemRoute("/order-items", HttpMethod.POST, usecase);
  }

  getHandler(): TypedRouteHandler<CreateOrderItemRouteProps> {
    return async (request, reply) => {
      try {
        const usecaseResponse = await this.usecase.execute(
          {
            ...request.body,
            branchForeignId: request.body.auth.branchId,
          },
          getAuthenticatedUsername(request.body),
        );
        return reply.status(201).send(usecaseResponse);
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
      summary: "Create Order Item",
      body: {
        type: "object",
        additionalProperties: false,
        properties: {
          orderForeignId: {
            type: "string",
          },
          sellingPrice: {
            type: "number",
          },
          discount: {
            type: "number",
          },
          quantity: {
            type: "number",
          },
          productCode: {
            type: "string",
          },
        },
        required: [
          "orderForeignId",
          "sellingPrice",
          "discount",
          "quantity",
          "productCode",
        ],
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
        "201": {
          type: "object",
          additionalProperties: true,
        },
      },
    };
  }
}
