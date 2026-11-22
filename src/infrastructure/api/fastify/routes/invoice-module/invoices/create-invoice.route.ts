import { getAuthenticatedUsername } from "../../route";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { FastifySchema, RouteGenericInterface } from "fastify";
import { HttpMethod, Route, TypedRouteHandler, RequestAuth } from "../../route";
import {
  CreateInvoiceUsecase,
  CreateInvoiceInputDto,
} from "@/usecases/invoice-usecases/create-invoice.usecase";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

type CreateInvoiceRouteProps = {
  Body: { auth: RequestAuth } & Omit<CreateInvoiceInputDto, "branchForeignId">;
} & RouteGenericInterface;

export class CreateInvoiceRoute implements Route<CreateInvoiceRouteProps> {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly usecase: CreateInvoiceUsecase,
  ) {}

  public static create(usecase: CreateInvoiceUsecase) {
    return new CreateInvoiceRoute("/invoices", HttpMethod.POST, usecase);
  }

  getHandler(): TypedRouteHandler<CreateInvoiceRouteProps> {
    return async (request, reply) => {
      try {
        const usecaseResponse = await this.usecase.execute(
          { ...request.body, branchForeignId: request.body.auth.branchId },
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
      tags: ["invoice"],
      summary: "Create Invoice",
      body: {
        type: "object",
        additionalProperties: false,
        properties: {
          invoiceNumber: {
            type: "number",
          },
          freight_type: {
            type: "string",
          },
          operationForeignId: {
            type: "string",
          },
          partnerForeignId: {
            type: "string",
          },
          transporterForeignId: {
            type: "string",
          },
          orderForeignId: {
            type: "string",
            nullable: true,
          },
          paymentForeignId: {
            type: "string",
            nullable: true,
          },
        },
        required: [
          "invoiceNumber",
          "freight_type",
          "operationForeignId",
          "partnerForeignId",
          "transporterForeignId",
          "orderForeignId",
          "paymentForeignId",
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
