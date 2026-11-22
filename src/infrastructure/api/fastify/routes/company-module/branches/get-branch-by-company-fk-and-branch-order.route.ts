import { getAuthenticatedUsername } from "../../route";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { FastifySchema, RouteGenericInterface } from "fastify";
import { HttpMethod, Route, TypedRouteHandler } from "../../route";
import {
  FindBranchByCompanyFkAndBranchOrderUsecase,
  FindBranchByCompanyFkAndBranchOrderInputDto,
} from "@/usecases/branch-usecases/find-by-company-fk-and-branch-order.usecase";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

type GetBranchByCompanyFkAndBranchOrderRouteProps = {
  Querystring: FindBranchByCompanyFkAndBranchOrderInputDto;
} & RouteGenericInterface;

export class GetBranchByCompanyFkAndBranchOrderRoute
  implements Route<GetBranchByCompanyFkAndBranchOrderRouteProps>
{
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly usecase: FindBranchByCompanyFkAndBranchOrderUsecase,
  ) {}

  public static create(usecase: FindBranchByCompanyFkAndBranchOrderUsecase) {
    return new GetBranchByCompanyFkAndBranchOrderRoute(
      "/branches/by-company-fk-and-branch-order",
      HttpMethod.GET,
      usecase,
    );
  }

  getHandler(): TypedRouteHandler<GetBranchByCompanyFkAndBranchOrderRouteProps> {
    return async (request, reply) => {
      try {
        const usecaseResponse = await this.usecase.execute(
          { ...request.query },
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
      tags: ["branch"],
      summary: "Find Branch By Company Fk And Branch Order",
      querystring: {
        type: "object",
        additionalProperties: false,
        properties: {
          branchOrder: {
            type: "string",
          },
          companyForeignId: {
            type: "string",
          },
        },
        required: ["branchOrder", "companyForeignId"],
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
