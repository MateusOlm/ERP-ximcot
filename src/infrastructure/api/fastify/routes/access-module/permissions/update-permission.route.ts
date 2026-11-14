import { FastifySchema, RouteGenericInterface } from "fastify";
import { HttpMethod, Route, TypedRouteHandler } from "../../route";
import { UpdatePermissionUsecase, UpdatePermissionInputDTO } from "@/usecases/permission-usecases/update-permission.usecase";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

type UpdatePermissionRouteProps = {
  Params: Pick<UpdatePermissionInputDTO, "userForeignId" | "moduleForeignId" | "permissionMethodForeignId">;
  Body: Omit<UpdatePermissionInputDTO, "userForeignId" | "moduleForeignId" | "permissionMethodForeignId">;
} & RouteGenericInterface;

export class UpdatePermissionRoute implements Route<UpdatePermissionRouteProps> {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly usecase: UpdatePermissionUsecase,
  ) {}

  public static create(usecase: UpdatePermissionUsecase) {
    return new UpdatePermissionRoute("/permissions/:userForeignId/:moduleForeignId/:permissionMethodForeignId", HttpMethod.PUT, usecase);
  }

  getHandler(): TypedRouteHandler<UpdatePermissionRouteProps> {
    return async (request, reply) => {
      try {
        const usecaseResponse = await this.usecase.execute({ ...request.body, ...request.params });
        return reply.status(200).send(usecaseResponse);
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

  getPath(): string {
    return this.path;
  }

  getMethod(): HttpMethod {
    return this.method;
  }

  getDocs(): FastifySchema {
    return {
      "tags": [
        "permission"
      ],
      "summary": "Update Permission",
      "params": {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "userForeignId": {
            "type": "string"
          },
          "moduleForeignId": {
            "type": "string"
          },
          "permissionMethodForeignId": {
            "type": "string"
          }
        },
        "required": [
          "userForeignId",
          "moduleForeignId",
          "permissionMethodForeignId"
        ]
      },
      "body": {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "isEnable": {
            "type": "boolean"
          }
        },
        "required": [
          "isEnable"
        ]
      },
      "response": {
        400: { type: "object", properties: { message: { type: "string" } }, required: ["message"] },
        401: { type: "object", properties: { message: { type: "string" } }, required: ["message"] },
        404: { type: "object", properties: { message: { type: "string" } }, required: ["message"] },
        409: { type: "object", properties: { message: { type: "string" } }, required: ["message"] },
        500: { type: "object", properties: { message: { type: "string" } }, required: ["message"] },
        "200": {
          "type": "object",
          "additionalProperties": true
        }
      }
    };
  }
}
