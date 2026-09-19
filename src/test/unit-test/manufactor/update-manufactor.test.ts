import { describe, expect, it } from "vitest";
import { CreateManufactorUsecase as CreateSeedUsecase } from "@/usecases/manufactor-usecases/create-manufactor.usecase";
import { UpdateManufactorUsecase as UpdateUsecase } from "@/usecases/manufactor-usecases/update-manufactor.usecase";
import { InMemoryManufactorDb } from "./in-memory-manufactor-db";

describe("update manufactor usecase test", () => {
  it("should update an existing manufactor", async () => {
    const database = InMemoryManufactorDb.create();
    await CreateSeedUsecase.create(database).execute({ name: "Fornecedor A", document: "12345678000199", email: null, telephone: null });

    const output = await UpdateUsecase.create(database).execute({ id: database.items[0].id, name: "Fornecedor B", document: "12345678000199", email: "supplier@ximcot.test", telephone: null });

    expect(output).toMatchObject({ name: "Fornecedor B" });
  });
});
