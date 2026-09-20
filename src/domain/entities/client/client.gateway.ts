import { Client } from "./client";

export interface ClientGateway {
  save(client: Client): Promise<Client>;
  update(client: Client): Promise<Client>;
  list(): Promise<Client[]>;
  findById(id: string): Promise<Client>;
  findByDocument(document: string): Promise<Client>;
}
