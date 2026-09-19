import { describe, expect, it } from "vitest";
import { CreatePermissionUsecase } from "@/usecases/permission-usecases/create-permission.usecase";
import { InMemoryPermissionDb } from "./in-memory-permission-db";

describe("create permission usecase test", () => {
  it("should create a new permission", async () => {
    const database = InMemoryPermissionDb.create();
    const output = await CreatePermissionUsecase.create(database).execute({ userForeignId: "user-1", moduleForeignId: "module-1", permissionMethodForeignId: "method-1", isEnable: true });

    expect(output).toMatchObject({ isEnable: true });
    expect(database.items).toHaveLength(1);
  });
});
