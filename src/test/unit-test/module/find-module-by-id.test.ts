import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateModuleUsecase as CreateSeedUsecase } from "@/usecases/module-usecases/create-module.usecase";
import { FindModuleByIdUsecase as FindUsecase } from "@/usecases/module-usecases/find-module-by-id.usecase";
import { InMemoryModuleDb } from "./in-memory-module-db";

describe("find module usecase test", () => {
  it("should find a module", async () => {
    const database = InMemoryModuleDb.create();
    await CreateSeedUsecase.create(database, allowAllPermissionGateway).execute(
      { applicationModule: "sales" },
    );

    const output = await FindUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ applicationModule: "sales" });
  });
});
