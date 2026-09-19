import { describe, expect, it } from "vitest";
import { CreatePermissionUsecase as CreateSeedUsecase } from "@/usecases/permission-usecases/create-permission.usecase";
import { FindPermissionUsecase as FindUsecase } from "@/usecases/permission-usecases/find-permission-by-id.usecase";
import { InMemoryPermissionDb } from "./in-memory-permission-db";

describe("find permission usecase test", () => {
  it("should find a permission", async () => {
    const database = InMemoryPermissionDb.create();
    await CreateSeedUsecase.create(database).execute({ userForeignId: "user-1", moduleForeignId: "module-1", permissionMethodForeignId: "method-1", isEnable: true });

    const output = await FindUsecase.create(database).execute({ userForeignId: database.items[0].userForeignId, moduleForeignId: database.items[0].moduleForeignId, permissionMethodForeignId: database.items[0].permissionMethodForeignId });

    expect(output).toMatchObject({ isEnable: true });
  });
});
