import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreatePermissionMethodUsecase as CreateSeedUsecase } from "@/usecases/permission-method-usecases/create-permission-method.usecase";
import { ListPermissionMethodUsecase as ListUsecase } from "@/usecases/permission-method-usecases/list-permission-method.usecase";
import { InMemoryPermissionMethodDb } from "./in-memory-permission-method-db";

describe("list permission-method usecase test", () => {
  it("should return a permission-method list", async () => {
    const database = InMemoryPermissionMethodDb.create();
    await CreateSeedUsecase.create(database, allowAllPermissionGateway).execute(
      { method: "read" },
    );

    const output = await ListUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute();

    expect(output.permissionMethods).toHaveLength(1);
    expect(output.permissionMethods[0]).toMatchObject({ method: "read" });
  });
});
