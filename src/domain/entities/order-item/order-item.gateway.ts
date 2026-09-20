import { OrderItem } from "./order-item";

export interface OrderItemsGateway {
  save(client: OrderItem): Promise<OrderItem>;
  update(client: OrderItem): Promise<OrderItem>;
  list(): Promise<OrderItem[]>;
  findByProductFkAndOrderFK(productForeignId: string, orderForeignId: string): Promise<OrderItem>;
}
