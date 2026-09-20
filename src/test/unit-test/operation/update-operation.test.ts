import { describe, expect, it } from "vitest";
import { Operation } from "@/domain/entities/operation/operation";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { UpdateOperationUsecase } from "@/usecases/operation-usecases/update-operation.usecase";
import { InMemoryOperationDb } from "./in-memory-operation-db";

describe("update operation usecase test", () => {
  it("should update an existing operation", async () => {
    const operation = Operation.create(undefined, "Venda");
    const database = InMemoryOperationDb.create([operation]);

    const output = await UpdateOperationUsecase.create(database).execute({
      id: operation.id,
      name: "Venda interestadual",
    });

    expect(output).toEqual({
      id: operation.id,
      name: "Venda interestadual",
    });
  });

  it("should reject when the operation does not exist", async () => {
    const database = InMemoryOperationDb.create();

    await expect(
      UpdateOperationUsecase.create(database).execute({
        id: "missing-id",
        name: "Venda",
      }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError);
  });
});
