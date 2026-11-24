import { CloseCashierSessionError } from "@/domain/errors/global-errors/close-cashier-session-error";
import { getAuthenticatedUsername } from "../../route";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { FastifySchema, RouteGenericInterface } from "fastify";
import { HttpMethod, Route, TypedRouteHandler, RequestAuth } from "../../route";
import {
  CreateInvoiceByOrderUsecase,
  CreateInvoiceByOrderInputDto,
} from "@/usecases/invoice-usecases/create-invoice-by-order.usecase";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

type CreateInvoiceByOrderRouteProps = {
  Body: { auth: RequestAuth } & Omit<CreateInvoiceByOrderInputDto, "branchForeignId" | "username">;
} & RouteGenericInterface;

export class CreateInvoiceByOrderRoute implements Route<CreateInvoiceByOrderRouteProps> {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly usecase: CreateInvoiceByOrderUsecase,
  ) {}

  public static create(usecase: CreateInvoiceByOrderUsecase) {
    return new CreateInvoiceByOrderRoute("/invoices/by-order", HttpMethod.POST, usecase);
  }

  getHandler(): TypedRouteHandler<CreateInvoiceByOrderRouteProps> {
    return async (request, reply) => {
      try {
        const usecaseResponse = await this.usecase.execute(
          { ...request.body, branchForeignId: request.body.auth.branchId, username: getAuthenticatedUsername(request.body) },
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
          error instanceof CloseCashierSessionError ||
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
      tags: ["invoice"],
      summary: "Create Invoice",
      body: {
        type: "object",
        additionalProperties: false,
        properties: {
          freight_type: { type: "string", minLength: 1, maxLength: 30 },
          transporterForeignId: { type: "string", minLength: 1 },
          orderForeignId: { type: "string", minLength: 1 },
        },
        required: ["freight_type", "transporterForeignId", "orderForeignId"],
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
