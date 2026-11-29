import Ajv from "ajv";
import { Usecase } from "@/usecases/usecases";
import { HttpMethod, Route } from "@/infrastructure/api/fastify/routes/route";
import { GeminiReadTool } from "@/infrastructure/artificial-intelligence/gemini/gemini";
import { GetBankAccountByIdRoute } from "@/infrastructure/api/fastify/routes/cashier-module/bank-accounts/get-bank-account-by-id.route";
import { GetBankAccountsRoute } from "@/infrastructure/api/fastify/routes/cashier-module/bank-accounts/get-bank-accounts.route";
import { GetDepositByIdRoute } from "@/infrastructure/api/fastify/routes/invoice-module/deposits/get-deposit-by-id.route";
import { GetDepositsRoute } from "@/infrastructure/api/fastify/routes/invoice-module/deposits/get-deposits.route";
import { GetOrderByIdRoute } from "@/infrastructure/api/fastify/routes/order-module/orders/get-order-by-id.route";
import { GetOrdersRoute } from "@/infrastructure/api/fastify/routes/order-module/orders/get-orders.route";
import { GetOrdersWithoutInvoiceRoute } from "@/infrastructure/api/fastify/routes/order-module/orders/get-orders-without-invoice.route";
import { GetInvoicesRoute } from "@/infrastructure/api/fastify/routes/invoice-module/invoices/get-invoices.route";
import { GetInvoicesByProductRoute } from "@/infrastructure/api/fastify/routes/invoice-module/invoices/get-invoices-by-product.route";
import { GetPaymentsRoute } from "@/infrastructure/api/fastify/routes/cashier-module/payments/get-payments.route";
import { GetProductsRoute } from "@/infrastructure/api/fastify/routes/product-module/products/get-products.route";
import { GetProductByCodeRoute } from "@/infrastructure/api/fastify/routes/product-module/products/get-product-by-code.route";
import { GetCashierSessionsRoute } from "@/infrastructure/api/fastify/routes/cashier-module/cashier-sessions/get-cashier-sessions.route";
import { GetCashierSessionByIdRoute } from "@/infrastructure/api/fastify/routes/cashier-module/cashier-sessions/get-cashier-session-by-id.route";
import { GetLastCashierSessionByUserForeignIdRoute } from "@/infrastructure/api/fastify/routes/cashier-module/cashier-sessions/get-last-cashier-session-by-user-foreign-id.route";

// Explicit allowlist: global GETs and mutations must never become AI tools.
type ReadUsecases = {
  findBankAccountByIdUsecase: Parameters<typeof GetBankAccountByIdRoute.create>[0];
  listBankAccountUsecase: Parameters<typeof GetBankAccountsRoute.create>[0];
  findDepositByIdUsecase: Parameters<typeof GetDepositByIdRoute.create>[0];
  listDepositUsecase: Parameters<typeof GetDepositsRoute.create>[0];
  findOrderByIdUsecase: Parameters<typeof GetOrderByIdRoute.create>[0];
  listOrderUsecase: Parameters<typeof GetOrdersRoute.create>[0];
  listOrderWithoutInvoiceUsecase: Parameters<typeof GetOrdersWithoutInvoiceRoute.create>[0];
  listInvoiceUsecase: Parameters<typeof GetInvoicesRoute.create>[0];
  listInvoiceByProductUsecase: Parameters<typeof GetInvoicesByProductRoute.create>[0];
  listPaymentUsecase: Parameters<typeof GetPaymentsRoute.create>[0];
  listProductUsecase: Parameters<typeof GetProductsRoute.create>[0];
  findProductByCodeUsecase: Parameters<typeof GetProductByCodeRoute.create>[0];
  listCashierSessionUsecase: Parameters<typeof GetCashierSessionsRoute.create>[0];
  findCashierSessionByIdUsecase: Parameters<typeof GetCashierSessionByIdRoute.create>[0];
  findLastCashierSessionByUserForeignIdUsecase: Parameters<typeof GetLastCashierSessionByUserForeignIdRoute.create>[0];
};

type ReadUsecaseName = keyof ReadUsecases;

const ajv = new Ajv({ allErrors: true, strict: false, validateFormats: false });

function readTool(name: ReadUsecaseName, route: Route, usecase: Usecase<Record<string, unknown>, unknown>): GeminiReadTool {
  if (route.getMethod() !== HttpMethod.GET) throw new Error("Only GET routes can be AI tools");
  const docs = route.getDocs();
  const query = (docs.querystring ?? {}) as { properties?: Record<string, object>; required?: string[] };
  const params = (docs.params ?? {}) as { properties?: Record<string, object>; required?: string[] };
  // Tenant and identity arguments are never exposed to or accepted from the model.
  const reserved = new Set(["username", "authenticatedUsername", "branchForeignId", "companyForeignId", "auth"]);
  const properties = Object.fromEntries(Object.entries({ ...query.properties, ...params.properties }).filter(([key]) => !reserved.has(key)));
  const required = [...(query.required ?? []), ...(params.required ?? [])].filter(key => !reserved.has(key));
  const schema = { type: "object", properties, required, additionalProperties: false };
  const validate = ajv.compile(schema);
  return {
    declaration: {
      name,
      description: `${docs.summary ?? name}. Somente leitura no contexto autenticado. Listas paginadas não representam totais.`,
      parametersJsonSchema: schema,
    },
    async execute(args, context) {
      if (!validate(args)) throw new RangeError("Invalid tool arguments");
      const pagination = "page" in properties ? { page: 1, size: args.size ?? args.limit ?? 50 } : {};
      return usecase.execute({ ...pagination, ...args, ...context }, context.username);
    },
  };
}

export function makeGeminiTools(usecases: ReadUsecases): GeminiReadTool[] {
  return [
    readTool("findBankAccountByIdUsecase", GetBankAccountByIdRoute.create(usecases.findBankAccountByIdUsecase), usecases.findBankAccountByIdUsecase),
    readTool("listBankAccountUsecase", GetBankAccountsRoute.create(usecases.listBankAccountUsecase), usecases.listBankAccountUsecase),
    readTool("findDepositByIdUsecase", GetDepositByIdRoute.create(usecases.findDepositByIdUsecase), usecases.findDepositByIdUsecase),
    readTool("listDepositUsecase", GetDepositsRoute.create(usecases.listDepositUsecase), usecases.listDepositUsecase),
    readTool("findOrderByIdUsecase", GetOrderByIdRoute.create(usecases.findOrderByIdUsecase), usecases.findOrderByIdUsecase),
    readTool("listOrderUsecase", GetOrdersRoute.create(usecases.listOrderUsecase), usecases.listOrderUsecase),
    readTool("listOrderWithoutInvoiceUsecase", GetOrdersWithoutInvoiceRoute.create(usecases.listOrderWithoutInvoiceUsecase), usecases.listOrderWithoutInvoiceUsecase),
    readTool("listInvoiceUsecase", GetInvoicesRoute.create(usecases.listInvoiceUsecase), usecases.listInvoiceUsecase),
    readTool("listInvoiceByProductUsecase", GetInvoicesByProductRoute.create(usecases.listInvoiceByProductUsecase), usecases.listInvoiceByProductUsecase),
    readTool("listPaymentUsecase", GetPaymentsRoute.create(usecases.listPaymentUsecase), usecases.listPaymentUsecase),
    readTool("listProductUsecase", GetProductsRoute.create(usecases.listProductUsecase), usecases.listProductUsecase),
    readTool("findProductByCodeUsecase", GetProductByCodeRoute.create(usecases.findProductByCodeUsecase), usecases.findProductByCodeUsecase),
    readTool("listCashierSessionUsecase", GetCashierSessionsRoute.create(usecases.listCashierSessionUsecase), usecases.listCashierSessionUsecase),
    readTool("findCashierSessionByIdUsecase", GetCashierSessionByIdRoute.create(usecases.findCashierSessionByIdUsecase), usecases.findCashierSessionByIdUsecase),
    readTool("findLastCashierSessionByUserForeignIdUsecase", GetLastCashierSessionByUserForeignIdRoute.create(usecases.findLastCashierSessionByUserForeignIdUsecase), usecases.findLastCashierSessionByUserForeignIdUsecase),
  ];
}
