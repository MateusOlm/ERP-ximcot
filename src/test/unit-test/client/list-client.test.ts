import { describe, expect, it } from "vitest";
import { CreateClientUsecase } from "@/usecases/client-usecases/create-client.usecase";
import { ListClientUsecase } from "@/usecases/client-usecases/list-client.usecase";
import { InMemoryClientDb } from "./in-memory-client-db";

describe("list client usecase test", () => {
  it("should return a client list", async () => {
    const database = InMemoryClientDb.create();
    await CreateClientUsecase.create(database).execute({ name: "Cliente A", companyName: "Ximcot", document: "12345678000199", email: null, telefone: null, cepCode: "50000000", street: "Rua do Sol", homeNumber: "10", state: "PE", city: "Recife", neighborhood: "Centro", addressComplementInfo: null, additionalAddressInfo: null });

    const output = await ListClientUsecase.create(database).execute();

    expect(output.clients).toHaveLength(1);
    expect(output.clients[0]).toMatchObject({ name: "Cliente A", document: "12345678000199", isEnable: true });
  });
});
