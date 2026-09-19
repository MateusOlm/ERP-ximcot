import { describe, expect, it } from "vitest";
import { CreateManufactorUsecase } from "@/usecases/manufactor-usecases/create-manufactor.usecase";
import { InMemoryManufactorDb } from "./in-memory-manufactor-db";

describe("create manufactor usecase test", () => {
  it("should create a new manufactor", async () => {
    const database = InMemoryManufactorDb.create();
    const output = await CreateManufactorUsecase.create(database).execute({ name: "Fornecedor A", document: "12345678000199", email: null, telephone: null });

    expect(output).toMatchObject({ name: "Fornecedor A", document: "12345678000199" });
    expect(database.items).toHaveLength(1);
  });
});
