import { describe, expect, it } from "vitest";
import { CreateManufactorUsecase as CreateSeedUsecase } from "@/usecases/manufactor-usecases/create-manufactor.usecase";
import { ListManufactorUsecase as ListUsecase } from "@/usecases/manufactor-usecases/list-maunfactor.usecase";
import { InMemoryManufactorDb } from "./in-memory-manufactor-db";

describe("list manufactor usecase test", () => {
  it("should return a manufactor list", async () => {
    const database = InMemoryManufactorDb.create();
    await CreateSeedUsecase.create(database).execute({ name: "Fornecedor A", document: "12345678000199", email: null, telephone: null });

    const output = await ListUsecase.create(database).execute();

    expect(output.manufactors).toHaveLength(1);
    expect(output.manufactors[0]).toMatchObject({ name: "Fornecedor A", document: "12345678000199" });
  });
});
