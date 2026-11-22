import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateOperationUsecase } from "@/usecases/operation-usecases/create-operation.usecase";
import { InMemoryOperationDb } from "./in-memory-operation-db";

describe("create operation usecase test", () => {
  it("should create a new operation", async () => {
    const database = InMemoryOperationDb.create();

    const output = await CreateOperationUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({
      name: "Venda",
      isInput: false,
    });

    expect(output).toMatchObject({ name: "Venda" });
    expect(database.items).toHaveLength(1);
  });
});
