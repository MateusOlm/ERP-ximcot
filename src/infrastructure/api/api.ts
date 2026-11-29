import { Route } from "./fastify/routes/route";

export type Policy = "AUTHENTICATED" | "USERAUTHENTICATED" | "UNAUTHENTICATED";

export interface Api {
  addRoutes(routes: Route[], policy: Policy): void;
  start(port: number, host: string): void;
}
