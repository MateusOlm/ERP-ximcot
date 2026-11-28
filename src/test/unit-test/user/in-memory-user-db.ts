import { User } from "@/domain/entities/access-module/user/user";
import { UserGateway } from "@/domain/entities/access-module/user/user.gateway";

export const fakeEncryptPassword = {
  encrypt: async (password: string) => `encrypted:${password}`,
  compare: async (password: string, userPassword: string) =>
    userPassword === `encrypted:${password}`,
};

export class InMemoryUserDb implements UserGateway {
  private constructor(public readonly items: User[]) {}

  public static create(items: User[] = []) {
    return new InMemoryUserDb([...items]);
  }

  async save(entity: User): Promise<User> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: User): Promise<User> {
    const keys = ["username"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<User[]> {
    return [...this.items];
  }

  async findByUsername(...values: string[]): Promise<User> {
    const keys = ["username"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }

  async findCredentialsByUsername(username: string): Promise<User> {
    return this.findByUsername(username);
  }
}
