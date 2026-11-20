import { describe, expect, it } from "vitest";
import { CreateUserUsecase as CreateSeedUsecase } from "@/usecases/user-usecases/create-user.usecase";
import { FindUserByUsernameUsecase as FindUsecase } from "@/usecases/user-usecases/find-user-by-username.usecase";
import { fakeEncryptPassword, InMemoryUserDb } from "./in-memory-user-db";

describe("find user usecase test", () => {
  it("should find a user", async () => {
    const database = InMemoryUserDb.create();
    await CreateSeedUsecase.create(database, fakeEncryptPassword).execute({ username: "qa-user", document: "12345678900", email: "qa@ximcot.test", telephone: "81999999999", password: "secret" });

    const output = await FindUsecase.create(database).execute({ username: database.items[0].username });

    expect(output).toMatchObject({ username: "qa-user", email: "qa@ximcot.test" });
  });
});
