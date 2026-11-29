import Fastify, { FastifyInstance } from "fastify";
import { Api, Policy } from "../api";
import { Route } from "./routes/route";
import fastifyJwt from "@fastify/jwt";
import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";
import fastifyCookie from "@fastify/cookie";
import fastifyCors from "@fastify/cors";

export class ApiFastify implements Api {
  private app: FastifyInstance;

  private constructor() {
    const secret = process.env.API_KEY;
    if (!secret) {
      throw new Error("API_KEY is required to start the API");
    }
    this.app = Fastify({
      logger: true,
    });
    const corsOrigins = (process.env.CORS_ORIGIN ?? "http://localhost:3000")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean);
    this.app.register(fastifyCors, {
      origin: corsOrigins,
      credentials: true,
      methods: ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization", "Company"],
    });
    this.app.register(fastifyJwt, { secret });
    this.app.register(fastifyCookie);
    this.app.register(fastifySwagger, {
      openapi: {
        openapi: "3.0.3",
        info: {
          title: "ERP Ximcot API",
          description: "Documentação da API do ERP Ximcot",
          version: "1.0.0",
        },
        components: {
          securitySchemes: {
            bearerAuth: {
              type: "http",
              scheme: "bearer",
              bearerFormat: "JWT",
            },
          },
        },
      },
    });

    this.app.register(fastifySwaggerUi, {
      routePrefix: "/docs",
    });
  }

  public static create() {
    return new ApiFastify();
  }

  addRoutes(routes: Route[], policy: Policy) {
    routes.forEach((route) => {
      this.app.register(async (app) => {
        if (policy == "AUTHENTICATED") {
          app.addHook("preHandler", async (request, reply) => {
            try {
              const userToken = request.cookies.token;
              const branchToken = request.headers.company as string;
              if (!userToken || !branchToken) {
                return reply.status(401).send({ message: "Invalid authentication token" });
              }
              const user = this.app.jwt.verify<{ username?: unknown }>(
                userToken,
              );
              const branch = this.app.jwt.verify<{
                id?: unknown;
                company?: unknown;
                compay?: unknown;
              }>(branchToken);
              const companyId = branch.company ?? branch.compay;
              request.body = {
                ...(request.body && typeof request.body === "object"
                  ? request.body
                  : {}),
                auth: {
                  username: user.username,
                  branchId: branch.id,
                  companyId,
                },
              };
            } catch {
              return reply
                .status(401)
                .send({ message: "Invalid authentication token" });
            }
          });
        }

        if (policy == "USERAUTHENTICATED") {
          app.addHook("preHandler", async (request, reply) => {
            try {
              const userToken = request.cookies.token;
              if (!userToken) {
                return reply.status(401).send({ message: "Invalid authentication token" });
              }
              const user = this.app.jwt.verify<{ username?: unknown }>(
                userToken,
              );
              request.body = {
                ...(request.body && typeof request.body === "object"
                  ? request.body
                  : {}),
                auth: { username: user.username },
              };
            } catch {
              return reply
                .status(401)
                .send({ message: "Invalid authentication token" });
            }
          });
        }

        const path = route.getPath();
        const method = route.getMethod();
        const handler = route.getHandler();
        const docs = route.getDocs();

        app.route({ method, url: path, schema: docs, handler });
      });
    });
  }

  start(port: number, host: string): void {
    this.app.listen({ port, host }, (err) => {
      if (err) {
        console.error(err);
        process.exitCode = 1;
        return;
      }
      console.log("Server running on port: ", port);
      this.listRoutes();
    });
  }

  private listRoutes() {
    const routes = this.app.printRoutes();
    console.log(routes);
  }
}
