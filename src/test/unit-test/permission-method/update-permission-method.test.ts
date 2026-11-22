import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreatePermissionMethodUsecase as CreateSeedUsecase } from "@/usecases/permission-method-usecases/create-permission-method.usecase";
import { UpdatePermissionMethodUsecase as UpdateUsecase } from "@/usecases/permission-method-usecases/update-permission-method.usecase";
import { InMemoryPermissionMethodDb } from "./in-memory-permission-method-db";

describe("update permission-method usecase test", () => {
  it("should update an existing permission-method", async () => {
    const database = InMemoryPermissionMethodDb.create();
    await CreateSeedUsecase.create(database, allowAllPermissionGateway).execute(
      { method: "read" },
    );

    const output = await UpdateUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ id: database.items[0].id, method: "write" });

    expect(output).toMatchObject({ method: "write" });
  });
});
