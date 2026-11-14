import { ApiFastify } from "@/infrastructure/api/fastify/api.fastify";
import { drizzleDB } from "@/infrastructure/repositories/drizzle/drizzle";
import { BcryptEncryptPassword } from "@/infrastructure/security/bcrypt/bcrypt-encrypt-pass-imp";
import { makeGateways } from "./gateways.factory";
import { makeUsecases } from "./usecases.factory";
import { makeRoutes } from "./routes.factory";

export function makeApi() {
  const gateways = makeGateways(drizzleDB);
  const encryptPassword = BcryptEncryptPassword.create();
  const usecases = makeUsecases(gateways, encryptPassword);
  const routes = makeRoutes(usecases);
  const api = ApiFastify.create();

  api.addRoutes(routes.UNAUTHENTICATED, "UNAUTHENTICATED");
  api.addRoutes(routes.USERAUTHENTICATED, "USERAUTHENTICATED");
  api.addRoutes(routes.AUTHENTICATED, "AUTHENTICATED");

  return api;
}
