import { describe, expect, it } from "vitest";
import { CreateUserUsecase } from "@/usecases/user-usecases/create-user.usecase";
import { fakeEncryptPassword, InMemoryUserDb } from "./in-memory-user-db";

describe("create user usecase test", () => {
  it("should create a new user", async () => {
    const database = InMemoryUserDb.create();
    const output = await CreateUserUsecase.create(database, fakeEncryptPassword).execute({ username: "qa-user", document: "12345678900", email: "qa@ximcot.test", telephone: "81999999999", password: "secret" });

    expect(output).toMatchObject({ username: "qa-user", email: "qa@ximcot.test" });
    expect(database.items).toHaveLength(1);
  });
});
