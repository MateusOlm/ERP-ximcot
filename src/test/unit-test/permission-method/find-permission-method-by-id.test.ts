import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreatePermissionMethodUsecase as CreateSeedUsecase } from "@/usecases/permission-method-usecases/create-permission-method.usecase";
import { FindPermissionMethodByIdUseCase as FindUsecase } from "@/usecases/permission-method-usecases/find-permission-method-by-id.usecase";
import { InMemoryPermissionMethodDb } from "./in-memory-permission-method-db";

describe("find permission-method usecase test", () => {
  it("should find a permission-method", async () => {
    const database = InMemoryPermissionMethodDb.create();
    await CreateSeedUsecase.create(database, allowAllPermissionGateway).execute(
      { method: "read" },
    );

    const output = await FindUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ method: "read" });
  });
});
