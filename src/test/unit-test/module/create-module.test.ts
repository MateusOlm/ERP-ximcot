import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateModuleUsecase } from "@/usecases/module-usecases/create-module.usecase";
import { InMemoryModuleDb } from "./in-memory-module-db";

describe("create module usecase test", () => {
  it("should create a new module", async () => {
    const database = InMemoryModuleDb.create();
    const output = await CreateModuleUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ applicationModule: "sales" });

    expect(output).toMatchObject({ applicationModule: "sales" });
    expect(database.items).toHaveLength(1);
  });
});
