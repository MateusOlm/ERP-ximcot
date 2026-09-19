import { Client } from "@/domain/entities/client/client";
import { ClientGateway } from "@/domain/entities/client/client.gateway";

export class InMemoryClientDb implements ClientGateway {
  private constructor(public readonly items: Client[]) {}

  public static create(items: Client[] = []) {
    return new InMemoryClientDb([...items]);
  }

  async save(entity: Client): Promise<Client> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: Client): Promise<Client> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<Client[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<Client> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
