import { describe, expect, it } from "vitest";
import { CreateManufactorUsecase as CreateSeedUsecase } from "@/usecases/manufactor-usecases/create-manufactor.usecase";
import { FindManufactorByIdUsecase as FindUsecase } from "@/usecases/manufactor-usecases/find-manufactor-by-id.usecase";
import { InMemoryManufactorDb } from "./in-memory-manufactor-db";

describe("find manufactor usecase test", () => {
  it("should find a manufactor", async () => {
    const database = InMemoryManufactorDb.create();
    await CreateSeedUsecase.create(database).execute({ name: "Fornecedor A", document: "12345678000199", email: null, telephone: null });

    const output = await FindUsecase.create(database).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ name: "Fornecedor A", document: "12345678000199" });
  });
});
