import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { Operation } from "@/domain/entities/invoice-module/operation/operation";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { FindOperationByIdUsecase } from "@/usecases/operation-usecases/find-operation-by-id.usecase";
import { InMemoryOperationDb } from "./in-memory-operation-db";

describe("find operation by id usecase test", () => {
  it("should find an operation by id", async () => {
    const operation = Operation.create(undefined, "Venda", false);
    const database = InMemoryOperationDb.create([operation]);

    const output = await FindOperationByIdUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({
      id: operation.id,
    });

    expect(output).toEqual({ id: operation.id, name: "Venda", isInput: false });
  });

  it("should reject when the operation does not exist", async () => {
    const database = InMemoryOperationDb.create();

    await expect(
      FindOperationByIdUsecase.create(
        database,
        allowAllPermissionGateway,
      ).execute({ id: "missing-id" }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError);
  });
});
