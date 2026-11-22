import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateUserUsecase as CreateSeedUsecase } from "@/usecases/user-usecases/create-user.usecase";
import { ListUserUsecase as ListUsecase } from "@/usecases/user-usecases/list-user.usecase";
import { fakeEncryptPassword, InMemoryUserDb } from "./in-memory-user-db";

describe("list user usecase test", () => {
  it("should return a user list", async () => {
    const database = InMemoryUserDb.create();
    await CreateSeedUsecase.create(
      database,
      fakeEncryptPassword,
      allowAllPermissionGateway,
    ).execute({
      username: "qa-user",
      document: "12345678900",
      email: "qa@ximcot.test",
      telephone: "81999999999",
      password: "secret",
    });

    const output = await ListUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute();

    expect(output.users).toHaveLength(1);
    expect(output.users[0]).toMatchObject({
      username: "qa-user",
      email: "qa@ximcot.test",
    });
  });
});
