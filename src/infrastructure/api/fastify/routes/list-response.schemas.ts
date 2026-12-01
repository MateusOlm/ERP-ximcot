const string = { type: "string" } as const;
const number = { type: "number" } as const;
const boolean = { type: "boolean" } as const;
const nullable = (schema: object) => ({ anyOf: [schema, { type: "null" }] });
const array = (items: object) => ({ type: "array", items });
const object = (properties: Record<string, object>) => ({
  type: "object",
  properties,
  required: Object.keys(properties),
  additionalProperties: false,
});
const idName = object({ id: string, name: string });
const operation = object({ id: string, name: string, isInput: boolean });
const product = object({
  id: string,
  code: string,
  description: string,
  manufactor: nullable(idName),
});
const orderItem = object({
  id: string,
  orderForeignId: string,
  sellingPrice: number,
  discount: number,
  quantity: number,
  product,
});
const order = object({
  id: string,
  orderNumber: number,
  invoiceForeignId: nullable(string),
  seller: idName,
  operation: idName,
  client: idName,
  orderItems: array(orderItem),
});
const invoiceItem = object({
  id: string,
  invoiceForeignId: string,
  quantity: number,
  unitPrice: number,
  deposit: idName,
  product,
});
const invoiceProperties = {
  id: string,
  invoiceNumber: number,
  operation,
  emitter: idName,
  addressee: idName,
  partner: idName,
};

export const listInvoiceResponseSchema = object({
  invoices: array(
    object({
      ...invoiceProperties,
      freight_type: nullable(string),
      transporter: nullable(idName),
      invoiceItems: array(invoiceItem),
      order: nullable(
        object({
          id: string,
          orderNumber: number,
          operation,
          seller: idName,
          client: idName,
        }),
      ),
      payment: nullable(object({ id: string, totalValue: number })),
    }),
  ),
});
export const listInvoiceByProductResponseSchema = object({
  invoices: array(object({ ...invoiceProperties, invoiceItems: invoiceItem })),
});
export const listOrderResponseSchema = object({ orders: array(order) });
export const listOrderWithoutInvoiceResponseSchema = listOrderResponseSchema;
export const listOrderItemResponseSchema = object({
  orderItems: array(orderItem),
});
export const listPartnerResponseSchema = object({
  partners: array(
    object({
      id: string,
      name: string,
      document: string,
      isEnable: boolean,
      partnerItems: array(
        object({
          id: string,
          partnerForeignId: string,
          isEnable: boolean,
          partnerType: idName,
        }),
      ),
    }),
  ),
});
export const listProductResponseSchema = object({
  products: array(
    object({
      id: string,
      code: string,
      description: string,
      manufactorCode: string,
      isEnable: boolean,
      manufactor: idName,
      productType: object({ id: string, type: string, isSalable: boolean }),
    }),
  ),
});
export const listUserResponseSchema = object({
  users: array(
    object({
      id: string,
      username: string,
      document: string,
      email: string,
      telephone: string,
    }),
  ),
});

const cashierSessionProperties = {
  id: string,
  openInstant: string,
  closeInstant: nullable(string),
  money: number,
};
const cashierSessionUser = object({ id: string, username: string });

export const listCashierSessionResponseSchema = object({
  cashierSessions: array(
    object({
      ...cashierSessionProperties,
      user: cashierSessionUser,
    }),
  ),
});

export const findCashierSessionByIdResponseSchema = object({
  ...cashierSessionProperties,
  payments: array(
    object({
      id: string,
      totalValue: number,
      invoiceForeignId: string,
    }),
  ),
  cashierTransactions: array(
    object({
      id: string,
      instant: string,
      value: number,
      transactionType: object({
        id: string,
        name: string,
        isIncome: boolean,
        isNegative: boolean,
      }),
    }),
  ),
  user: cashierSessionUser,
});
