import { describe, expect, it } from "vitest";
import { CreateModuleUsecase as CreateSeedUsecase } from "@/usecases/module-usecases/create-module.usecase";
import { UpdateModuleUsecase as UpdateUsecase } from "@/usecases/module-usecases/update-module.usecase";
import { InMemoryModuleDb } from "./in-memory-module-db";

describe("update module usecase test", () => {
  it("should update an existing module", async () => {
    const database = InMemoryModuleDb.create();
    await CreateSeedUsecase.create(database).execute({ applicationModule: "sales" });

    const output = await UpdateUsecase.create(database).execute({ id: database.items[0].id, applicationModule: "purchases" });

    expect(output).toMatchObject({ applicationModule: "purchases" });
  });
});
