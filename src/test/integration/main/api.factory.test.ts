import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { FastifyInstance } from "fastify";
import { makeApi } from "@/main/factory/api.factory";
import { User } from "@/domain/entities/access-module/user/user";
import { UserRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/access/user-gateway.imp";
import { BranchRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/company/branch-gateway.imp";
import { ProductRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/product/product-gateway.imp";
import { BcryptEncryptPassword } from "@/infrastructure/security/bcrypt/bcrypt-encrypt-pass-imp";
import { CreateOrderItemUsecase } from "@/usecases/order-item-usescases/create-order-item.usecase";
import { PermissionRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/access/permission-gateway.imp";

vi.hoisted(() => {
  vi.stubEnv("DATABASE_URL", "postgresql://test:test@localhost:5432/test");
});

describe("API composition", () => {
  let app: FastifyInstance;

  beforeEach(async () => {
    vi.stubEnv("API_KEY", "factory-test-secret");
    vi.spyOn(
      PermissionRepositoryDrizzle.prototype,
      "canAccessModule",
    ).mockResolvedValue(true);
    const api = makeApi();
    app = (api as unknown as { app: FastifyInstance }).app;
    await app.ready();
  });

  afterEach(async () => {
    await app.close();
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it("registers every endpoint and exposes its Swagger documentation", async () => {
    const response = await app.inject({ method: "GET", url: "/docs/json" });
    expect(response.statusCode).toBe(200);
    const operations = Object.values(response.json().paths).flatMap((path) =>
      Object.keys(path as object),
    );
    expect(operations).toHaveLength(117);
  });

  it("allows login without tokens and verifies the original password with bcrypt", async () => {
    const password = await BcryptEncryptPassword.create().encrypt("secret");
    const user = User.create(
      undefined,
      "qa-user",
      "12345678900",
      "qa@ximcot.test",
      "81999999999",
      password,
      [],
      [],
    );
    vi.spyOn(
      UserRepositoryDrizzle.prototype,
      "findByUsername",
    ).mockResolvedValue(user);

    const response = await app.inject({
      method: "POST",
      url: "/sign-in",
      payload: { username: "qa-user", password: "secret" },
    });
    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ username: "qa-user" });
    expect(response.cookies[0]).toMatchObject({
      name: "token",
      httpOnly: true,
    });

    const invalid = await app.inject({
      method: "POST",
      url: "/sign-in",
      payload: { username: "qa-user", password: "wrong" },
    });
    expect(invalid.statusCode).toBe(401);
  });

  it("allows branch selection with a user token and requires a branch for products", async () => {
    const listBranches = vi
      .spyOn(BranchRepositoryDrizzle.prototype, "list")
      .mockResolvedValue([]);
    const listProducts = vi
      .spyOn(ProductRepositoryDrizzle.prototype, "list")
      .mockResolvedValue([]);
    const cookies = { token: app.jwt.sign({ username: "qa-user" }) };

    expect(
      (await app.inject({ method: "GET", url: "/branches" })).statusCode,
    ).toBe(401);
    const branches = await app.inject({
      method: "GET",
      url: "/branches",
      cookies,
    });
    expect(branches.statusCode).toBe(200);
    expect(listBranches).toHaveBeenCalledOnce();

    expect(
      (await app.inject({ method: "GET", url: "/products", cookies }))
        .statusCode,
    ).toBe(401);
    expect(listProducts).not.toHaveBeenCalled();
    const products = await app.inject({
      method: "GET",
      url: "/products",
      cookies,
      headers: {
        company: app.jwt.sign({ id: "branch-id", company: "company-id" }),
      },
    });
    expect(products.statusCode).toBe(200);
    expect(listProducts).toHaveBeenCalledWith("company-id");
  });

  it("uses the branch token when creating an order item", async () => {
    const execute = vi
      .spyOn(CreateOrderItemUsecase.prototype, "execute")
      .mockResolvedValue({ id: "order-item-id" } as never);
    const payload = {
      orderForeignId: "order-id",
      sellingPrice: 100,
      discount: 10,
      quantity: 2,
      productCode: "product-code",
    };

    const response = await app.inject({
      method: "POST",
      url: "/order-items",
      cookies: { token: app.jwt.sign({ username: "qa-user" }) },
      headers: {
        company: app.jwt.sign({ id: "branch-id", company: "company-id" }),
      },
      payload,
    });

    expect(response.statusCode).toBe(201);
    expect(execute).toHaveBeenCalledWith(
      expect.objectContaining({ ...payload, branchForeignId: "branch-id" }),
      "qa-user",
    );
  });
});
