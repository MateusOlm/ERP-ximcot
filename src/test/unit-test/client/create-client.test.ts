import { describe, expect, it } from "vitest";
import { CreateClientUsecase } from "@/usecases/client-usecases/create-client.usecase";
import { InMemoryClientDb } from "./in-memory-client-db";

describe("create client usecase test", () => {
  it("should create a new client", async () => {
    const database = InMemoryClientDb.create();
    const output = await CreateClientUsecase.create(database).execute({ name: "Cliente A", companyName: "Ximcot", document: "12345678000199", email: null, telefone: null, cepCode: "50000000", street: "Rua do Sol", homeNumber: "10", state: "PE", city: "Recife", neighborhood: "Centro", addressComplementInfo: null, additionalAddressInfo: null });

    expect(output).toMatchObject({ name: "Cliente A", document: "12345678000199", isEnable: true });
    expect(database.items).toHaveLength(1);
  });
});
