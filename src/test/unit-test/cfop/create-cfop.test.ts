import { describe, expect, it } from "vitest";
import { CreateCfopUsecase } from "@/usecases/cfop-usecases/create-cfop.usecase";
import { InMemoryCfopDb } from "./in-memory-cfop-db";

describe("create cfop usecase test", () => {
  it("should create a new cfop", async () => {
    const database = InMemoryCfopDb.create();
    const output = await CreateCfopUsecase.create(database).execute({ name: "Venda", cfopNumer: "5102" });

    expect(output).toMatchObject({ name: "Venda", cfopNumer: "5102" });
    expect(database.items).toHaveLength(1);
  });
});
