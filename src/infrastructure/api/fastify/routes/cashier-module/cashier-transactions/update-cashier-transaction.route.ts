import { getAuthenticatedUsername } from "../../route";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { FastifySchema, RouteGenericInterface } from "fastify";
import { HttpMethod, Route, TypedRouteHandler } from "../../route";
import {
  UpdateCashierTransactionUsecase,
  UpdateCashierTransactionInputDto,
} from "@/usecases/cashier-transaction-usecases/update-cashier-transaction.usecase";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

type UpdateCashierTransactionRouteProps = {
  Params: Pick<UpdateCashierTransactionInputDto, "id">;
  Body: Omit<UpdateCashierTransactionInputDto, "id">;
} & RouteGenericInterface;

export class UpdateCashierTransactionRoute
  implements Route<UpdateCashierTransactionRouteProps>
{
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly usecase: UpdateCashierTransactionUsecase,
  ) {}

  public static create(usecase: UpdateCashierTransactionUsecase) {
    return new UpdateCashierTransactionRoute(
      "/cashier-transactions/:id",
      HttpMethod.PUT,
      usecase,
    );
  }

  getHandler(): TypedRouteHandler<UpdateCashierTransactionRouteProps> {
    return async (request, reply) => {
      try {
        const usecaseResponse = await this.usecase.execute(
          { ...request.body, ...request.params },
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
      tags: ["cashier-transaction"],
      summary: "Update Cashier Transaction",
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
          instant: {
            type: "string",
          },
          value: {
            type: "number",
          },
          transactionMethodForeignId: {
            type: "string",
          },
        },
        required: ["instant", "value", "transactionMethodForeignId"],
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
