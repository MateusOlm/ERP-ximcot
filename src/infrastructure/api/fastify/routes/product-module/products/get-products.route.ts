import { listProductResponseSchema } from "../../list-response.schemas";
import { getAuthenticatedUsername } from "../../route";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { FastifySchema, RouteGenericInterface } from "fastify";
import { HttpMethod, Route, TypedRouteHandler, RequestAuth } from "../../route";
import {
  ListProductUsecase,
  ListProductInputDto,
} from "@/usecases/product-usecases/list-product.usecase";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

type GetProductsRouteProps = {
  Body: { auth: RequestAuth };
  Querystring: Omit<ListProductInputDto, "companyForeignId">;
} & RouteGenericInterface;

export class GetProductsRoute implements Route<GetProductsRouteProps> {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly usecase: ListProductUsecase,
  ) {}

  public static create(usecase: ListProductUsecase) {
    return new GetProductsRoute("/products", HttpMethod.GET, usecase);
  }

  getHandler(): TypedRouteHandler<GetProductsRouteProps> {
    return async (request, reply) => {
      try {
        const usecaseResponse = await this.usecase.execute(
          {
            ...(request.query as object),
            companyForeignId: request.body.auth.companyId,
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
      tags: ["product"],
      summary: "List Product",
      querystring: {
        type: "object",
        additionalProperties: false,
        properties: {
          search: { type: "string" },
          page: { type: "integer", minimum: 1 },
          size: { type: "integer", minimum: 1, maximum: 100 },
          limit: { type: "integer", minimum: 1, maximum: 100 },
          code: { type: "string" },
          description: { type: "string" },
          isEnable: { type: "boolean" },
          manufactorForeignId: { type: "string" },
          productTypeForeignId: { type: "string" },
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
        "200": listProductResponseSchema,
      },
    };
  }
}
