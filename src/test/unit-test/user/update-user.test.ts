import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateUserUsecase as CreateSeedUsecase } from "@/usecases/user-usecases/create-user.usecase";
import { UpdateUserUsecase as UpdateUsecase } from "@/usecases/user-usecases/update-user.usecase";
import { fakeEncryptPassword, InMemoryUserDb } from "./in-memory-user-db";

describe("update user usecase test", () => {
  it("should update an existing user", async () => {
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

    const output = await UpdateUsecase.create(
      database,
      fakeEncryptPassword,
      allowAllPermissionGateway,
    ).execute({
      id: database.items[0].id,
      username: database.items[0].username,
      document: "12345678900",
      email: "updated@ximcot.test",
      telephone: "81999999999",
      password: "new-secret",
    });

    expect(output).toMatchObject({
      username: "qa-user",
      email: "updated@ximcot.test",
    });
  });
});
