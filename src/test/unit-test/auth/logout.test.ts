import Fastify from "fastify";
import fastifyCookie from "@fastify/cookie";
import { describe, expect, it } from "vitest";
import { LogoutRoute } from "@/infrastructure/api/fastify/routes/auth-module/logout.route";

describe("LogoutRoute", () => {
  it("expires the authentication cookie", async () => {
    const app = Fastify();
    await app.register(fastifyCookie);
    const route = LogoutRoute.create();
    app.route({
      method: route.getMethod(),
      url: route.getPath(),
      schema: route.getDocs(),
      handler: route.getHandler(),
    });

    try {
      const response = await app.inject({ method: "POST", url: "/logout", headers: { cookie: "token=abc" } });
      expect(response.statusCode).toBe(204);
      expect(response.headers["set-cookie"]).toMatch(/token=;.*Max-Age=0.*Path=\//);
    } finally {
      await app.close();
    }
  });
});
