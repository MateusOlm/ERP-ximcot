import { Order } from "./order";

export interface OrderGateway {
    save(client: Order): Promise<Order>;
    update(client: Order): Promise<Order>;
    list(): Promise<Order[]>;
    findByOrderNumber(number: number): Promise<Order>;
    findById(id: string): Promise<Order>;
}