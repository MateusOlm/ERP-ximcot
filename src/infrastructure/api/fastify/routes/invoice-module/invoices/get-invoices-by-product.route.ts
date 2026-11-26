import { listInvoiceByProductResponseSchema } from "../../list-response.schemas";
import { getAuthenticatedUsername } from "../../route";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { FastifySchema, RouteGenericInterface } from "fastify";
import { HttpMethod, Route, TypedRouteHandler, RequestAuth } from "../../route";
import { ListInvoiceByProductUsecase } from "@/usecases/invoice-usecases/list-invoice-by-product.usecase";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

type GetInvoicesByProductRouteProps = {
  Body: { auth: RequestAuth };
  Params: { productForeignId: string };
} & RouteGenericInterface;

export class GetInvoicesByProductRoute
  implements Route<GetInvoicesByProductRouteProps>
{
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly usecase: ListInvoiceByProductUsecase,
  ) {}

  public static create(usecase: ListInvoiceByProductUsecase) {
    return new GetInvoicesByProductRoute(
      "/invoices/product/:productForeignId",
      HttpMethod.GET,
      usecase,
    );
  }

  getHandler(): TypedRouteHandler<GetInvoicesByProductRouteProps> {
    return async (request, reply) => {
      try {
        const usecaseResponse = await this.usecase.execute(
          {
            productForeignId: request.params.productForeignId,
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
      tags: ["invoice"],
      summary: "List invoices by product",
      params: {
        type: "object",
        properties: { productForeignId: { type: "string", minLength: 1 } },
        required: ["productForeignId"],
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
        "200": listInvoiceByProductResponseSchema,
      },
    };
  }
}
