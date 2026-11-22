import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreatePermissionMethodUsecase } from "@/usecases/permission-method-usecases/create-permission-method.usecase";
import { InMemoryPermissionMethodDb } from "./in-memory-permission-method-db";

describe("create permission-method usecase test", () => {
  it("should create a new permission-method", async () => {
    const database = InMemoryPermissionMethodDb.create();
    const output = await CreatePermissionMethodUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ method: "read" });

    expect(output).toMatchObject({ method: "read" });
    expect(database.items).toHaveLength(1);
  });
});
