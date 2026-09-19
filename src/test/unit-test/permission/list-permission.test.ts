import { describe, expect, it } from "vitest";
import { CreatePermissionUsecase as CreateSeedUsecase } from "@/usecases/permission-usecases/create-permission.usecase";
import { ListPermissionUsecase as ListUsecase } from "@/usecases/permission-usecases/list-permission.usecase";
import { InMemoryPermissionDb } from "./in-memory-permission-db";

describe("list permission usecase test", () => {
  it("should return a permission list", async () => {
    const database = InMemoryPermissionDb.create();
    await CreateSeedUsecase.create(database).execute({ userForeignId: "user-1", moduleForeignId: "module-1", permissionMethodForeignId: "method-1", isEnable: true });

    const output = await ListUsecase.create(database).execute();

    expect(output.permissions).toHaveLength(1);
    expect(output.permissions[0]).toMatchObject({ isEnable: true });
  });
});
