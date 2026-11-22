import { getAuthenticatedUsername } from "../../route";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { FastifySchema, RouteGenericInterface } from "fastify";
import { HttpMethod, Route, RequestAuth, TypedRouteHandler } from "../../route";
import {
  UpdatePaymentUsecase,
  UpdatePaymentInputDTO,
} from "@/usecases/payment-usecases/update-payment.usecase";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

type UpdatePaymentRouteProps = {
  Params: Pick<UpdatePaymentInputDTO, "id">;
  Body: { auth: RequestAuth } & Omit<
    UpdatePaymentInputDTO,
    "id" | "branchForeignId" | "username"
  >;
} & RouteGenericInterface;

export class UpdatePaymentRoute implements Route<UpdatePaymentRouteProps> {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly usecase: UpdatePaymentUsecase,
  ) {}

  public static create(usecase: UpdatePaymentUsecase) {
    return new UpdatePaymentRoute("/payments/:id", HttpMethod.PUT, usecase);
  }

  getHandler(): TypedRouteHandler<UpdatePaymentRouteProps> {
    return async (request, reply) => {
      try {
        const usecaseResponse = await this.usecase.execute(
          {
            ...request.body,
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
      tags: ["payment"],
      summary: "Update Payment",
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
        "200": {
          type: "object",
          additionalProperties: true,
        },
      },
    };
  }
}
