import Fastify, { FastifyInstance } from "fastify";
import { Api, Policy } from "../api";
import { Route } from "./routes/route";
import fastifyJwt from "@fastify/jwt";
import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";
import fastifyCookie from "@fastify/cookie";

export class ApiFastify implements Api {
  private app: FastifyInstance;

  private constructor() {
    this.app = Fastify();
    this.app.register(fastifyJwt);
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
    this.app.register(async () => {
      if (policy == "AUTHENTICATED") {
        
      }

      if (policy == "USERAUTHENTICATED") {
        
      }
      
      routes.map((route) => {
        const path = route.getPath();
        const method = route.getMethod();
        const handler = route.getHandler();
        const docs = route.getDocs();

        this.app[method](path, docs, handler);
      });
    });
  }

  start(port: number): void {
    this.app.listen({ port }, (err) => {
      console.log("Server running on port: ", port);
      this.listRoutes();
      if (err) {
        this.app.log.error(err);
      }
    });
  }

  private listRoutes() {
    const routes = this.app.printRoutes();
    console.log(routes);
  }
}
