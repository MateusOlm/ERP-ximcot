import { FastifySchema, RouteGenericInterface } from "fastify";
import { PromptUsecase } from "@/usecases/artificial-intelligence-usecase/prompt.usecase";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { getAuthenticatedUsername, HttpMethod, RequestAuth, Route, TypedRouteHandler } from "../route";

type PromptRequest = RouteGenericInterface & { Body: { prompt: string; auth: RequestAuth } };

export class PromptRoute implements Route<PromptRequest> {
  private constructor(private readonly usecase: PromptUsecase) {}
  static create(usecase: PromptUsecase) { return new PromptRoute(usecase); }
  getPath() { return "/prompt"; }
  getMethod() { return HttpMethod.POST; }
  getHandler(): TypedRouteHandler<PromptRequest> {
    return async (request, reply) => {
      try {
        const result = await this.usecase.execute({ prompt: request.body.prompt, branchForeignId: request.body.auth.branchId }, getAuthenticatedUsername(request.body));
        return reply.status(200).send(result);
      } catch (error) {
        if (error instanceof PermissionDenied) return reply.status(403).send({ message: error.message });
        if (error instanceof CredentialInvalidError) return reply.status(401).send({ message: error.message });
        if (error instanceof ResourceNotFoundError) return reply.status(404).send({ message: error.message });
        if (error instanceof RangeError) return reply.status(400).send({ message: error.message });
        request.log.error({ err: error }, "Prompt execution failed");
        return reply.status(500).send({ message: "Não foi possível consultar a IA no momento" });
      }
    };
  }
  getDocs(): FastifySchema {
    return {
      tags: ["artificial-intelligence"],
      summary: "Consultar o assistente do ERP (permissão IA/GET)",
      security: [{ bearerAuth: [] }],
      body: {
        type: "object", additionalProperties: false, required: ["prompt"],
        properties: { prompt: { type: "string", minLength: 1, maxLength: 10000 } },
      },
      response: {
        200: { type: "object", required: ["answer"], properties: { answer: { type: "string" } } },
      },
    };
  }
}
