import { getAuthenticatedUsername } from "../../route";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { FastifySchema, RouteGenericInterface } from "fastify";
import { HttpMethod, Route, RequestAuth, TypedRouteHandler } from "../../route";
import {
  CreatePaymentUsecase,
  CreatePaymentInputDTO,
} from "@/usecases/payment-usecases/create-payment.usecase";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

type CreatePaymentRouteProps = {
  Body: { auth: RequestAuth } & Omit<
    CreatePaymentInputDTO,
    "branchForeignId" | "username"
  >;
} & RouteGenericInterface;

export class CreatePaymentRoute implements Route<CreatePaymentRouteProps> {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly usecase: CreatePaymentUsecase,
  ) {}

  public static create(usecase: CreatePaymentUsecase) {
    return new CreatePaymentRoute("/payments", HttpMethod.POST, usecase);
  }

  getHandler(): TypedRouteHandler<CreatePaymentRouteProps> {
    return async (request, reply) => {
      try {
        const usecaseResponse = await this.usecase.execute(
          {
            ...request.body,
            branchForeignId: request.body.auth.branchId,
            username: request.body.auth.username,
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
      tags: ["payment"],
      summary: "Create Payment",
      body: {
        type: "object",
        additionalProperties: false,
        properties: {
          totalValue: {
            type: "number",
          },
          bankAccountForeignId: {
            type: "string",
          },
          cashierSessionForeignId: {
            type: "string",
            nullable: true,
          },
          invoiceForeignId: {
            type: "string",
          },
        },
        required: [
          "totalValue",
          "bankAccountForeignId",
          "cashierSessionForeignId",
          "invoiceForeignId",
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
