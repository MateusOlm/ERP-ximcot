import { describe, expect, it } from "vitest";
import { CreateModuleUsecase as CreateSeedUsecase } from "@/usecases/module-usecases/create-module.usecase";
import { ListModuleUsecase as ListUsecase } from "@/usecases/module-usecases/list-module.usecase";
import { InMemoryModuleDb } from "./in-memory-module-db";

describe("list module usecase test", () => {
  it("should return a module list", async () => {
    const database = InMemoryModuleDb.create();
    await CreateSeedUsecase.create(database).execute({ applicationModule: "sales" });

    const output = await ListUsecase.create(database).execute();

    expect(output.modules).toHaveLength(1);
    expect(output.modules[0]).toMatchObject({ applicationModule: "sales" });
  });
});
