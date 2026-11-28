import { FastifySchema, RouteGenericInterface } from "fastify";
import { HttpMethod, Route, TypedRouteHandler } from "../route";

export class LogoutRoute implements Route {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
  ) {}

  public static create() {
    return new LogoutRoute("/logout", HttpMethod.POST);
  }

  getHandler(): TypedRouteHandler<RouteGenericInterface> {
    return async (_request, reply) =>
      reply.clearCookie("token", { path: "/" }).status(204).send();
  }

  getPath(): string { return this.path; }
  getMethod(): HttpMethod { return this.method; }
  getDocs(): FastifySchema {
    return {
      tags: ["auth"],
      summary: "Encerrar sessão e remover o cookie de autenticação",
      response: { 204: { type: "null", description: "Sessão encerrada" } },
    };
  }
}
