import { User } from "@/domain/entities/access-module/user/user";

export interface UserGateway {
  save(user: User): Promise<User>;
  update(user: User): Promise<User>;
  list(): Promise<User[]>;
  findByUsername(username: string): Promise<User>;
}