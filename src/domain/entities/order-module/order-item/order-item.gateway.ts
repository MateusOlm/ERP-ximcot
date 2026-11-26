import { OrderItem } from "@/domain/entities/order-module/order-item/order-item";

export interface OrderItemsGateway {
  save(client: OrderItem): Promise<OrderItem>;
  update(client: OrderItem): Promise<OrderItem>;
  list(): Promise<OrderItem[]>;
  listByOrderFk(id: string): Promise<OrderItem[]>; 
  findById(id: string): Promise<OrderItem>;
  deleteOrderItem(id: string): Promise<boolean>;
}
