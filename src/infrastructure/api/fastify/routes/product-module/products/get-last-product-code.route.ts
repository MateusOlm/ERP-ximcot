import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { FindLastProductCodeUsecase } from "@/usecases/product-usecases/find-last-product-code";
import { FastifySchema, RouteGenericInterface } from "fastify";
import {
  getAuthenticatedUsername,
  HttpMethod,
  RequestAuth,
  Route,
  TypedRouteHandler,
} from "../../route";

type GetLastProductCodeRouteProps = {
  Body: { auth: RequestAuth };
} & RouteGenericInterface;

export class GetLastProductCodeRoute implements Route<GetLastProductCodeRouteProps> {
  private constructor(private readonly usecase: FindLastProductCodeUsecase) {}

  public static create(usecase: FindLastProductCodeUsecase) {
    return new GetLastProductCodeRoute(usecase);
  }

  getHandler(): TypedRouteHandler<GetLastProductCodeRouteProps> {
    return async (request, reply) => {
      try {
        const response = await this.usecase.execute(
          { companyForeignId: request.body.auth.companyId },
          getAuthenticatedUsername(request.body),
        );
        return reply.status(200).send(response);
      } catch (error) {
        if (error instanceof PermissionDenied) {
          return reply.status(403).send({ message: error.message });
        }
        if (error instanceof ResourceNotFoundError) {
          return reply.status(404).send({ message: error.message });
        }
        request.log.error({ err: error }, "Route execution failed");
        return reply.status(500).send({ message: "Internal server error" });
      }
    };
  }

  getPath(): string {
    return "/products/last-code";
  }

  getMethod(): HttpMethod {
    return HttpMethod.GET;
  }

  getDocs(): FastifySchema {
    const error = {
      type: "object",
      properties: { message: { type: "string" } },
      required: ["message"],
    };
    return {
      tags: ["product"],
      summary: "Find Last Product Code",
      response: {
        200: {
          type: "object",
          properties: { lastProductCode: { type: "string" } },
          required: ["lastProductCode"],
        },
        401: error,
        403: error,
        404: error,
        500: error,
      },
    };
  }
}
