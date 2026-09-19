import { describe, expect, it } from "vitest";
import { CreatePermissionUsecase as CreateSeedUsecase } from "@/usecases/permission-usecases/create-permission.usecase";
import { UpdatePermissionUsecase as UpdateUsecase } from "@/usecases/permission-usecases/update-permission.usecase";
import { InMemoryPermissionDb } from "./in-memory-permission-db";

describe("update permission usecase test", () => {
  it("should update an existing permission", async () => {
    const database = InMemoryPermissionDb.create();
    await CreateSeedUsecase.create(database).execute({ userForeignId: "user-1", moduleForeignId: "module-1", permissionMethodForeignId: "method-1", isEnable: true });

    const output = await UpdateUsecase.create(database).execute({ userForeignId: database.items[0].userForeignId, moduleForeignId: database.items[0].moduleForeignId, permissionMethodForeignId: database.items[0].permissionMethodForeignId, isEnable: false });

    expect(output).toMatchObject({ isEnable: false });
  });
});
