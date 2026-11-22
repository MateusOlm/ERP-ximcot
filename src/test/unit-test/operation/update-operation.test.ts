import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { Operation } from "@/domain/entities/invoice-module/operation/operation";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { UpdateOperationUsecase } from "@/usecases/operation-usecases/update-operation.usecase";
import { InMemoryOperationDb } from "./in-memory-operation-db";

describe("update operation usecase test", () => {
  it("should update an existing operation", async () => {
    const operation = Operation.create(undefined, "Venda", false);
    const database = InMemoryOperationDb.create([operation]);

    const output = await UpdateOperationUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({
      id: operation.id,
      name: "Venda interestadual",
      isInput: false,
    });

    expect(output).toEqual({
      id: operation.id,
      name: "Venda interestadual",
      isInput: false,
    });
  });

  it("should reject when the operation does not exist", async () => {
    const database = InMemoryOperationDb.create();

    await expect(
      UpdateOperationUsecase.create(
        database,
        allowAllPermissionGateway,
      ).execute({
        id: "missing-id",
        name: "Venda",
        isInput: false,
      }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError);
  });
});
