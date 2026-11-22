import { getAuthenticatedUsername } from "../route";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { FastifySchema, RouteGenericInterface } from "fastify";
import { HttpMethod, Route, TypedRouteHandler } from "../route";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import {
  FindBranchByIdInputDto,
  FindBranchByIdUsecase,
} from "@/usecases/branch-usecases/find-branch-by-id.usecase";

type BranchTokenRouteProps = {
  Body: FindBranchByIdInputDto;
} & RouteGenericInterface;

export class BranchTokenRoute implements Route<BranchTokenRouteProps> {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly findBranchByIdUsecase: FindBranchByIdUsecase,
  ) {}

  public static create(findBranchByIdUsecase: FindBranchByIdUsecase) {
    return new BranchTokenRoute(
      "/branch-token",
      HttpMethod.POST,
      findBranchByIdUsecase,
    );
  }

  getHandler(): TypedRouteHandler<BranchTokenRouteProps> {
    return async (request, reply) => {
      try {
        const { id } = request.body;
        const branch = await this.findBranchByIdUsecase.execute(
          { id },
          getAuthenticatedUsername(request.body),
        );
        const token = await reply.jwtSign(
          {
            id: branch.id,
            name: branch.name,
            company: branch.companyForeignId,
          },
          { expiresIn: "8h" },
        );
        return reply.status(200).send({ token });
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
      tags: ["auth"],
      summary: "Emitir token da filial",
      body: {
        type: "object",
        additionalProperties: false,
        required: ["id"],
        properties: { id: { type: "string", minLength: 1 } },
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
        200: {
          type: "object",
          required: ["token"],
          properties: { token: { type: "string" } },
        },
      },
    };
  }
}
