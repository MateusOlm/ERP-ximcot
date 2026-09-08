import { OrderItem } from "./orderItem";

export interface OrderItemsGateway {
  save(client: OrderItem): Promise<OrderItem>;
  update(client: OrderItem): Promise<OrderItem>;
  list(): Promise<OrderItem[]>;
  findById(id: string): Promise<OrderItem>;
}
