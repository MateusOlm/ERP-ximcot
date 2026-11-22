import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { beforeEach, describe, expect, it } from "vitest";
import { Module } from "@/domain/entities/access-module/module/module";
import { Permission } from "@/domain/entities/access-module/permission/permission";
import { PermissionMethod } from "@/domain/entities/access-module/permission-method/permission-method";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { CreatePermissionUsecase } from "@/usecases/permission-usecases/create-permission.usecase";
import { FindPermissionUsecase } from "@/usecases/permission-usecases/find-permission-by-id.usecase";
import { ListPermissionUsecase } from "@/usecases/permission-usecases/list-permission.usecase";
import { UpdatePermissionUsecase } from "@/usecases/permission-usecases/update-permission.usecase";
import { InMemoryPermissionDb } from "./in-memory-permission-db";

describe("permission use cases", () => {
  const applicationModule = Module.create("module-1", "sales");
  const permissionMethod = PermissionMethod.create("method-1", "read");
  const moduleGateway = { findById: async () => applicationModule } as any;
  const methodGateway = { findById: async () => permissionMethod } as any;
  let database: InMemoryPermissionDb;

  beforeEach(() => {
    database = InMemoryPermissionDb.create();
  });

  it("creates a permission with its module and method", async () => {
    const output = await CreatePermissionUsecase.create(
      database,
      moduleGateway,
      methodGateway,
      allowAllPermissionGateway,
    ).execute({
      userForeignId: "user-1",
      moduleForeignId: applicationModule.id,
      permissionMethodForeignId: permissionMethod.id,
      isEnable: true,
    });

    expect(output).toEqual({
      userForeignId: "user-1",
      isEnable: true,
      module: { id: applicationModule.id, applicationModule: "sales" },
      permissionMethod: { id: permissionMethod.id, method: "read" },
    });
    expect(database.items).toHaveLength(1);
  });

  it("rejects a duplicated permission", async () => {
    database = InMemoryPermissionDb.create([
      Permission.create("user-1", true, applicationModule, permissionMethod),
    ]);

    await expect(
      CreatePermissionUsecase.create(
        database,
        moduleGateway,
        methodGateway,
        allowAllPermissionGateway,
      ).execute({
        userForeignId: "user-1",
        moduleForeignId: applicationModule.id,
        permissionMethodForeignId: permissionMethod.id,
        isEnable: true,
      }),
    ).rejects.toBeInstanceOf(ResourceAlreadyExistError);
  });

  it("finds, lists and disables a permission", async () => {
    const permission = Permission.create(
      "user-1",
      true,
      applicationModule,
      permissionMethod,
    );
    database = InMemoryPermissionDb.create([permission]);
    const input = {
      userForeignId: "user-1",
      moduleForeignId: applicationModule.id,
      permissionMethodForeignId: permissionMethod.id,
    };

    await expect(
      FindPermissionUsecase.create(database, allowAllPermissionGateway).execute(
        input,
      ),
    ).resolves.toMatchObject({
      userForeignId: "user-1",
      isEnable: true,
    });

    const listed = await ListPermissionUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute();
    expect(listed.permissions).toHaveLength(1);
    expect(listed.permissions[0].module).toMatchObject({
      applicationModule: "sales",
    });

    const updated = await UpdatePermissionUsecase.create(
      database,
      moduleGateway,
      methodGateway,
      allowAllPermissionGateway,
    ).execute({ ...input, isEnable: false });
    expect(updated.isEnable).toBe(false);
    expect(database.items[0].isEnable).toBe(false);
  });
});
