import { describe, expect, it } from "vitest";
import { CreateCfopUsecase } from "@/usecases/cfop-usecases/create-cfop.usecase";
import { UpdateCfopUsecase } from "@/usecases/cfop-usecases/update-cfop.usecase";
import { InMemoryCfopDb } from "./in-memory-cfop-db";

describe("update cfop usecase test", () => {
  it("should update an existing cfop", async () => {
    const database = InMemoryCfopDb.create();
    await CreateCfopUsecase.create(database).execute({ name: "Venda", cfopNumer: "5102" });

    const output = await UpdateCfopUsecase.create(database).execute({ id: database.items[0].id, name: "Venda interestadual", cfopNumer: "6102" });

    expect(output).toMatchObject({ name: "Venda interestadual", cfopNumer: "6102" });
  });
});
