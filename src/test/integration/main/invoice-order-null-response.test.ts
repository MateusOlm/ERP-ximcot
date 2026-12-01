import Fastify from "fastify";
import { describe, expect, it } from "vitest";
import {
  listInvoiceResponseSchema,
  listOrderResponseSchema,
} from "@/infrastructure/api/fastify/routes/list-response.schemas";
import { UpdateOrderRoute } from "@/infrastructure/api/fastify/routes/order-module/orders/update-order.route";

describe("invoice and order HTTP contracts", () => {
  it("preserves nullable freight, transporter and manufacturer in GET lists", async () => {
    const app = Fastify();
    app.get("/invoices", { schema: { response: { 200: listInvoiceResponseSchema } } }, async () => ({
      invoices: [{
        id: "invoice-1", invoiceNumber: 1, freight_type: null,
        operation: { id: "operation-1", name: "Sale", isInput: false },
        emitter: { id: "branch-1", name: "Branch" },
        addressee: { id: "client-1", name: "Client" },
        partner: { id: "client-1", name: "Client" },
        transporter: null,
        invoiceItems: [], order: null, payment: null,
      }],
    }));
    app.get("/orders", { schema: { response: { 200: listOrderResponseSchema } } }, async () => ({
      orders: [{
        id: "order-1", orderNumber: 1, invoiceForeignId: null,
        seller: { id: "seller-1", name: "Seller" },
        operation: { id: "operation-1", name: "Sale" },
        client: { id: "client-1", name: "Client" },
        orderItems: [{
          id: "item-1", orderForeignId: "order-1", sellingPrice: 10,
          discount: 0, quantity: 1,
          product: { id: "product-1", code: "P1", description: "Product", manufactor: null },
        }],
      }],
    }));

    try {
      const invoices = await app.inject({ url: "/invoices" });
      const orders = await app.inject({ url: "/orders" });
      expect(invoices.statusCode).toBe(200);
      expect(invoices.json().invoices[0]).toMatchObject({ freight_type: null, transporter: null });
      expect(orders.statusCode).toBe(200);
      expect(orders.json().orders[0].orderItems[0].product.manufactor).toBeNull();
    } finally {
      await app.close();
    }
  });

  it("keeps a null invoice link when updating an order", async () => {
    const app = Fastify();
    const route = UpdateOrderRoute.create({} as never);
    app.put("/orders/:id", { schema: route.getDocs() }, async (request) => request.body);
    try {
      const response = await app.inject({
        method: "PUT", url: "/orders/order-1",
        payload: {
          invoiceForeignId: null, sellerForeignId: "seller-1",
          clientForeignId: "client-1", operationForeignId: "operation-1",
          depositForeignId: "deposit-1",
        },
      });
      expect(response.statusCode).toBe(200);
      expect(response.json().invoiceForeignId).toBeNull();
    } finally {
      await app.close();
    }
  });
});
