import { getAuthenticatedUsername } from "../../route";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { FastifySchema, RouteGenericInterface } from "fastify";
import { HttpMethod, Route, TypedRouteHandler } from "../../route";
import {
  CreatePartnerUsecase,
  CreatePartnerInputDTO,
} from "@/usecases/partner-usecases/create-partner.usecase";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

type CreatePartnerRouteProps = {
  Body: CreatePartnerInputDTO;
} & RouteGenericInterface;

export class CreatePartnerRoute implements Route<CreatePartnerRouteProps> {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly usecase: CreatePartnerUsecase,
  ) {}

  public static create(usecase: CreatePartnerUsecase) {
    return new CreatePartnerRoute("/partners", HttpMethod.POST, usecase);
  }

  getHandler(): TypedRouteHandler<CreatePartnerRouteProps> {
    return async (request, reply) => {
      try {
        const usecaseResponse = await this.usecase.execute(
          { ...request.body },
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
      tags: ["partner"],
      summary: "Create Partner",
      body: {
        type: "object",
        additionalProperties: false,
        properties: {
          name: {
            type: "string",
          },
          companyName: {
            type: "string",
          },
          document: {
            type: "string",
          },
          email: {
            type: "string",
            nullable: true,
          },
          telephone: {
            type: "string",
            nullable: true,
          },
          cepCode: {
            type: "string",
          },
          street: {
            type: "string",
          },
          homeNumber: {
            type: "string",
          },
          state: {
            type: "string",
          },
          city: {
            type: "string",
          },
          neighborhood: {
            type: "string",
          },
          addressComplementInfo: {
            type: "string",
            nullable: true,
          },
          additionalAddressInfo: {
            type: "string",
            nullable: true,
          },
          partnerTypeForeignId: {
            type: "array",
            items: {
              type: "string",
            },
          },
        },
        required: [
          "name",
          "companyName",
          "document",
          "email",
          "telephone",
          "cepCode",
          "street",
          "homeNumber",
          "state",
          "city",
          "neighborhood",
          "addressComplementInfo",
          "additionalAddressInfo",
          "partnerTypeForeignId",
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
