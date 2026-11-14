import { FastifySchema, RouteGenericInterface } from "fastify";
import { HttpMethod, Route, TypedRouteHandler } from "../route";
import { FindCompanyByIdInputDto, FindCompanyByIdUsecase } from "@/usecases/company-usecases/find-company-by-id.usecase";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

type CompanyTokenRouteProps = {
  Body: FindCompanyByIdInputDto;
} & RouteGenericInterface;

export class CompanyTokenRoute implements Route<CompanyTokenRouteProps> {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly findCompanyByIdUsecase: FindCompanyByIdUsecase,
  ) {}

  public static create(findCompanyByIdUsecase: FindCompanyByIdUsecase) {
    return new CompanyTokenRoute("/company-token", HttpMethod.POST, findCompanyByIdUsecase);
  }

  getHandler(): TypedRouteHandler<CompanyTokenRouteProps> {
    return async (request, reply) => {
      try {
        const { id } = request.body;
        const company = await this.findCompanyByIdUsecase.execute({ id });
        const token = await reply.jwtSign({ id: company.id, name: company.name }, { expiresIn: "8h" });
        return reply.status(200).send({ token });
      } catch (error) {
        if (error instanceof CredentialInvalidError) {
          return reply.status(401).send({ message: error.message });
        }
        if (error instanceof ResourceNotFoundError) {
          return reply.status(404).send({ message: error.message });
        }
        if (error instanceof ResourceAlreadyExistError) {
          return reply.status(409).send({ message: error.message });
        }
        if (error instanceof IllegalOperationError || error instanceof RangeError) {
          return reply.status(400).send({ message: error.message });
        }
        request.log.error({ err: error }, "Route execution failed");
        return reply.status(500).send({ message: "Internal server error" });
      }
    };
  }

  getPath(): string { return this.path; }
  getMethod(): HttpMethod { return this.method; }
  getDocs(): FastifySchema {
    return {
      tags: ["auth"],
      summary: "Emitir token da empresa",
      body: {
        type: "object",
        additionalProperties: false,
        required: ["id"],
        properties: { id: { type: "string", minLength: 1 } },
      },
      response: {
        400: { type: "object", properties: { message: { type: "string" } }, required: ["message"] },
        401: { type: "object", properties: { message: { type: "string" } }, required: ["message"] },
        404: { type: "object", properties: { message: { type: "string" } }, required: ["message"] },
        409: { type: "object", properties: { message: { type: "string" } }, required: ["message"] },
        500: { type: "object", properties: { message: { type: "string" } }, required: ["message"] },
        200: {
          type: "object",
          required: ["token"],
          properties: { token: { type: "string" } },
        },
      },
    };
  }
}

// Preserve imports using the original misspelled name.
export { CompanyTokenRoute as CompayTokenRoute };
