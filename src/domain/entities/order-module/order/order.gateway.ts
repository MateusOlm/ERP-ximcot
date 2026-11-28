import { ListQuery } from "@/domain/list-query";
import { Order } from "@/domain/entities/order-module/order/order";

export type OrderListFilters = ListQuery & {
  orderNumber?: number;
  clientForeignId?: string;
  sellerForeignId?: string;
  operationForeignId?: string;
};

export interface OrderGateway {
  save(client: Order): Promise<Order>;
  update(client: Order): Promise<Order>;
  list(branchForeignId: string, filters?: OrderListFilters): Promise<Order[]>;
  listOrderWithoutInvoice(branchForeignId: string): Promise<Order[]>;
  findByOrderNumber(number: number, branchForeignId: string): Promise<Order>;
  findById(id: string, branchForeignId: string): Promise<Order>;
  findLastOrderNumberByBranch(branchForeignId: string): Promise<number>;
}
