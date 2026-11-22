import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { Operation } from "@/domain/entities/invoice-module/operation/operation";
import { ListOperationUsecase } from "@/usecases/operation-usecases/list-operation.usecase";
import { InMemoryOperationDb } from "./in-memory-operation-db";

describe("list operation usecase test", () => {
  it("should return an operation list", async () => {
    const operation = Operation.create(undefined, "Venda", false);
    const database = InMemoryOperationDb.create([operation]);

    const output = await ListOperationUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute();

    expect(output).toEqual({
      operations: [{ id: operation.id, name: "Venda", isInput: false }],
    });
  });
});
