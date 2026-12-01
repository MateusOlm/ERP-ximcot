import { PromptRoute } from "@/infrastructure/api/fastify/routes/artificial-intelligence-module/prompt.route";
import { DeletePaymentItemRoute } from "@/infrastructure/api/fastify/routes/cashier-module/payment-items/delete-payment-item.route";
import { DeleteOrderItemRoute } from "@/infrastructure/api/fastify/routes/order-module/order-items/delete-order-item.route";
import { DeleteInvoiceItemRoute } from "@/infrastructure/api/fastify/routes/invoice-module/invoice-items/delete-invoice-item.route";
import { GetOrdersWithoutInvoiceRoute } from "@/infrastructure/api/fastify/routes/order-module/orders/get-orders-without-invoice.route";
import { GetInvoicesByProductRoute } from "@/infrastructure/api/fastify/routes/invoice-module/invoices/get-invoices-by-product.route";
import { CreateInvoiceByOrderRoute } from "@/infrastructure/api/fastify/routes/invoice-module/invoices/create-invoice-by-order.route";
import { GetProductByIdRoute } from "@/infrastructure/api/fastify/routes/product-module/products/get-product-by-id.route";
import { GetUserByIdRoute } from "@/infrastructure/api/fastify/routes/access-module/users/get-user-by-id.route";
import { CreateModuleRoute } from "@/infrastructure/api/fastify/routes/access-module/modules/create-module.route";
import { GetModuleByIdRoute } from "@/infrastructure/api/fastify/routes/access-module/modules/get-module-by-id.route";
import { GetModulesRoute } from "@/infrastructure/api/fastify/routes/access-module/modules/get-modules.route";
import { UpdateModuleRoute } from "@/infrastructure/api/fastify/routes/access-module/modules/update-module.route";
import { CreatePermissionMethodRoute } from "@/infrastructure/api/fastify/routes/access-module/permission-methods/create-permission-method.route";
import { GetPermissionMethodByIdRoute } from "@/infrastructure/api/fastify/routes/access-module/permission-methods/get-permission-method-by-id.route";
import { GetPermissionMethodsRoute } from "@/infrastructure/api/fastify/routes/access-module/permission-methods/get-permission-methods.route";
import { UpdatePermissionMethodRoute } from "@/infrastructure/api/fastify/routes/access-module/permission-methods/update-permission-method.route";
import { CreatePermissionRoute } from "@/infrastructure/api/fastify/routes/access-module/permissions/create-permission.route";
import { GetPermissionByIdRoute } from "@/infrastructure/api/fastify/routes/access-module/permissions/get-permission-by-id.route";
import { GetPermissionsRoute } from "@/infrastructure/api/fastify/routes/access-module/permissions/get-permissions.route";
import { UpdatePermissionRoute } from "@/infrastructure/api/fastify/routes/access-module/permissions/update-permission.route";
import { CreateUserRoute } from "@/infrastructure/api/fastify/routes/access-module/users/create-user.route";
import { GetUserByUsernameRoute } from "@/infrastructure/api/fastify/routes/access-module/users/get-user-by-username.route";
import { GetUsersRoute } from "@/infrastructure/api/fastify/routes/access-module/users/get-users.route";
import { UpdateUserRoute } from "@/infrastructure/api/fastify/routes/access-module/users/update-user.route";
import { BranchTokenRoute } from "@/infrastructure/api/fastify/routes/auth-module/branch-token";
import { SignInRoute } from "@/infrastructure/api/fastify/routes/auth-module/sign-in.route";
import { LogoutRoute } from "@/infrastructure/api/fastify/routes/auth-module/logout.route";
import { UserSessionInfoRoute } from "@/infrastructure/api/fastify/routes/auth-module/user-session-info.route";
import { CreateCashierSessionRoute } from "@/infrastructure/api/fastify/routes/cashier-module/cashier-sessions/create-cashier-session.route";
import { GetCashierSessionByIdRoute } from "@/infrastructure/api/fastify/routes/cashier-module/cashier-sessions/get-cashier-session-by-id.route";
import { GetCashierSessionsRoute } from "@/infrastructure/api/fastify/routes/cashier-module/cashier-sessions/get-cashier-sessions.route";
import { GetLastCashierSessionByUserForeignIdRoute } from "@/infrastructure/api/fastify/routes/cashier-module/cashier-sessions/get-last-cashier-session-by-user-foreign-id.route";
import { UpdateCashierSessionRoute } from "@/infrastructure/api/fastify/routes/cashier-module/cashier-sessions/update-cashier-session.route";
import { CreateCashierTransactionRoute } from "@/infrastructure/api/fastify/routes/cashier-module/cashier-transactions/create-cashier-transaction.route";
import { GetCashierTransactionByIdRoute } from "@/infrastructure/api/fastify/routes/cashier-module/cashier-transactions/get-cashier-transaction-by-id.route";
import { GetCashierTransactionsRoute } from "@/infrastructure/api/fastify/routes/cashier-module/cashier-transactions/get-cashier-transactions.route";
import { UpdateCashierTransactionRoute } from "@/infrastructure/api/fastify/routes/cashier-module/cashier-transactions/update-cashier-transaction.route";
import { CreatePaymentItemRoute } from "@/infrastructure/api/fastify/routes/cashier-module/payment-items/create-payment-item.route";
import { GetPaymentItemByIdRoute } from "@/infrastructure/api/fastify/routes/cashier-module/payment-items/get-payment-item-by-id.route";
import { GetPaymentItemsRoute } from "@/infrastructure/api/fastify/routes/cashier-module/payment-items/get-payment-items.route";
import { UpdatePaymentItemRoute } from "@/infrastructure/api/fastify/routes/cashier-module/payment-items/update-payment-item.route";
import { CreatePaymentMethodRoute } from "@/infrastructure/api/fastify/routes/cashier-module/payment-methods/create-payment-method.route";
import { GetPaymentMethodByIdRoute } from "@/infrastructure/api/fastify/routes/cashier-module/payment-methods/get-payment-method-by-id.route";
import { GetPaymentMethodsRoute } from "@/infrastructure/api/fastify/routes/cashier-module/payment-methods/get-payment-methods.route";
import { UpdatePaymentMethodRoute } from "@/infrastructure/api/fastify/routes/cashier-module/payment-methods/update-payment-method.route";
import { CreatePaymentRoute } from "@/infrastructure/api/fastify/routes/cashier-module/payments/create-payment.route";
import { GetPaymentByIdRoute } from "@/infrastructure/api/fastify/routes/cashier-module/payments/get-payment-by-id.route";
import { GetPaymentsRoute } from "@/infrastructure/api/fastify/routes/cashier-module/payments/get-payments.route";
import { UpdatePaymentRoute } from "@/infrastructure/api/fastify/routes/cashier-module/payments/update-payment.route";
import { CreateTransactionMethodRoute } from "@/infrastructure/api/fastify/routes/cashier-module/transaction-methods/create-transaction-method.route";
import { GetTransactionMethodByIdRoute } from "@/infrastructure/api/fastify/routes/cashier-module/transaction-methods/get-transaction-method-by-id.route";
import { GetTransactionMethodsRoute } from "@/infrastructure/api/fastify/routes/cashier-module/transaction-methods/get-transaction-methods.route";
import { UpdateTransactionMethodRoute } from "@/infrastructure/api/fastify/routes/cashier-module/transaction-methods/update-transaction-method.route";
import { CreateBankAccountRoute } from "@/infrastructure/api/fastify/routes/cashier-module/bank-accounts/create-bank-account.route";
import { GetBankAccountByIdRoute } from "@/infrastructure/api/fastify/routes/cashier-module/bank-accounts/get-bank-account-by-id.route";
import { GetBankAccountsRoute } from "@/infrastructure/api/fastify/routes/cashier-module/bank-accounts/get-bank-accounts.route";
import { UpdateBankAccountRoute } from "@/infrastructure/api/fastify/routes/cashier-module/bank-accounts/update-bank-account.route";
import { CreateBranchRoute } from "@/infrastructure/api/fastify/routes/company-module/branches/create-branch.route";
import { GetBranchByCompanyFkAndBranchOrderRoute } from "@/infrastructure/api/fastify/routes/company-module/branches/get-branch-by-company-fk-and-branch-order.route";
import { GetBranchByIdRoute } from "@/infrastructure/api/fastify/routes/company-module/branches/get-branch-by-id.route";
import { GetBranchesRoute } from "@/infrastructure/api/fastify/routes/company-module/branches/get-branches.route";
import { UpdateBranchRoute } from "@/infrastructure/api/fastify/routes/company-module/branches/update-branch.route";
import { CreateCompanyRoute } from "@/infrastructure/api/fastify/routes/company-module/companies/create-company.route";
import { GetCompaniesRoute } from "@/infrastructure/api/fastify/routes/company-module/companies/get-companies.route";
import { GetCompanyByIdRoute } from "@/infrastructure/api/fastify/routes/company-module/companies/get-company-by-id.route";
import { GetCompanyByRootRoute } from "@/infrastructure/api/fastify/routes/company-module/companies/get-company-by-root.route";
import { UpdateCompanyRoute } from "@/infrastructure/api/fastify/routes/company-module/companies/update-company.route";
import { CreateEmploymentRoute } from "@/infrastructure/api/fastify/routes/company-module/employments/create-employment.route";
import { GetEmploymentByUserFkAndCompanyFkRoute } from "@/infrastructure/api/fastify/routes/company-module/employments/get-employment-by-user-fk-and-company-fk.route";
import { GetEmploymentsRoute } from "@/infrastructure/api/fastify/routes/company-module/employments/get-employments.route";
import { UpdateEmploymentRoute } from "@/infrastructure/api/fastify/routes/company-module/employments/update-employment.route";
import { CreateDepositRoute } from "@/infrastructure/api/fastify/routes/invoice-module/deposits/create-deposit.route";
import { GetDepositByIdRoute } from "@/infrastructure/api/fastify/routes/invoice-module/deposits/get-deposit-by-id.route";
import { GetDepositsRoute } from "@/infrastructure/api/fastify/routes/invoice-module/deposits/get-deposits.route";
import { UpdateDepositRoute } from "@/infrastructure/api/fastify/routes/invoice-module/deposits/update-deposit.route";
import { CreateInvoiceItemRoute } from "@/infrastructure/api/fastify/routes/invoice-module/invoice-items/create-invoice-item.route";
import { GetInvoiceItemByIdRoute } from "@/infrastructure/api/fastify/routes/invoice-module/invoice-items/get-invoice-item-by-id.route";
import { GetInvoiceItemsRoute } from "@/infrastructure/api/fastify/routes/invoice-module/invoice-items/get-invoice-items.route";
import { UpdateInvoiceItemRoute } from "@/infrastructure/api/fastify/routes/invoice-module/invoice-items/update-invoice-item.route";
import { CreateInvoiceRoute } from "@/infrastructure/api/fastify/routes/invoice-module/invoices/create-invoice.route";
import { GetInvoiceByIdRoute } from "@/infrastructure/api/fastify/routes/invoice-module/invoices/get-invoice-by-id.route";
import { GetInvoicesRoute } from "@/infrastructure/api/fastify/routes/invoice-module/invoices/get-invoices.route";
import { UpdateInvoiceRoute } from "@/infrastructure/api/fastify/routes/invoice-module/invoices/update-invoice.route";
import { CreateOperationRoute } from "@/infrastructure/api/fastify/routes/invoice-module/operations/create-operation.route";
import { GetOperationByIdRoute } from "@/infrastructure/api/fastify/routes/invoice-module/operations/get-operation-by-id.route";
import { GetOperationsRoute } from "@/infrastructure/api/fastify/routes/invoice-module/operations/get-operations.route";
import { UpdateOperationRoute } from "@/infrastructure/api/fastify/routes/invoice-module/operations/update-operation.route";
import { CreateOrderItemRoute } from "@/infrastructure/api/fastify/routes/order-module/order-items/create-order-item.route";
import { GetOrderItemByIdRoute } from "@/infrastructure/api/fastify/routes/order-module/order-items/get-order-item-by-id.route";
import { GetOrderItemsRoute } from "@/infrastructure/api/fastify/routes/order-module/order-items/get-order-items.route";
import { UpdateOrderItemRoute } from "@/infrastructure/api/fastify/routes/order-module/order-items/update-order-item.route";
import { CreateOrderRoute } from "@/infrastructure/api/fastify/routes/order-module/orders/create-order.route";
import { GetOrderByIdRoute } from "@/infrastructure/api/fastify/routes/order-module/orders/get-order-by-id.route";
import { GetOrdersRoute } from "@/infrastructure/api/fastify/routes/order-module/orders/get-orders.route";
import { UpdateOrderRoute } from "@/infrastructure/api/fastify/routes/order-module/orders/update-order.route";
import { CreateSellerRoute } from "@/infrastructure/api/fastify/routes/order-module/sellers/create-seller.route";
import { GetSellerByDocumentRoute } from "@/infrastructure/api/fastify/routes/order-module/sellers/get-seller-by-document.route";
import { GetSellerByIdRoute } from "@/infrastructure/api/fastify/routes/order-module/sellers/get-seller-by-id.route";
import { GetSellersRoute } from "@/infrastructure/api/fastify/routes/order-module/sellers/get-sellers.route";
import { UpdateSellerRoute } from "@/infrastructure/api/fastify/routes/order-module/sellers/update-seller.route";
import { CreatePartnerItemRoute } from "@/infrastructure/api/fastify/routes/partner-module/partner-items/create-partner-item.route";
import { GetPartnerItemByIdRoute } from "@/infrastructure/api/fastify/routes/partner-module/partner-items/get-partner-item-by-id.route";
import { GetPartnerItemsRoute } from "@/infrastructure/api/fastify/routes/partner-module/partner-items/get-partner-items.route";
import { UpdatePartnerItemRoute } from "@/infrastructure/api/fastify/routes/partner-module/partner-items/update-partner-item.route";
import { CreatePartnerTypeRoute } from "@/infrastructure/api/fastify/routes/partner-module/partner-types/create-partner-type.route";
import { GetPartnerTypeByIdRoute } from "@/infrastructure/api/fastify/routes/partner-module/partner-types/get-partner-type-by-id.route";
import { GetPartnerTypesRoute } from "@/infrastructure/api/fastify/routes/partner-module/partner-types/get-partner-types.route";
import { UpdatePartnerTypeRoute } from "@/infrastructure/api/fastify/routes/partner-module/partner-types/update-partner-type.route";
import { CreatePartnerRoute } from "@/infrastructure/api/fastify/routes/partner-module/partners/create-partner.route";
import { GetPartnerByDocumentRoute } from "@/infrastructure/api/fastify/routes/partner-module/partners/get-partner-by-document.route";
import { GetPartnerByIdRoute } from "@/infrastructure/api/fastify/routes/partner-module/partners/get-partner-by-id.route";
import { GetPartnersRoute } from "@/infrastructure/api/fastify/routes/partner-module/partners/get-partners.route";
import { UpdatePartnerRoute } from "@/infrastructure/api/fastify/routes/partner-module/partners/update-partner.route";
import { CreateProductTypeRoute } from "@/infrastructure/api/fastify/routes/product-module/product-types/create-product-type.route";
import { GetProductTypeByIdRoute } from "@/infrastructure/api/fastify/routes/product-module/product-types/get-product-type-by-id.route";
import { GetProductTypesRoute } from "@/infrastructure/api/fastify/routes/product-module/product-types/get-product-types.route";
import { UpdateProductTypeRoute } from "@/infrastructure/api/fastify/routes/product-module/product-types/update-product-type.route";
import { CreateProductRoute } from "@/infrastructure/api/fastify/routes/product-module/products/create-product.route";
import { GetLastProductCodeRoute } from "@/infrastructure/api/fastify/routes/product-module/products/get-last-product-code.route";
import { GetProductByCodeRoute } from "@/infrastructure/api/fastify/routes/product-module/products/get-product-by-code.route";
import { GetProductsRoute } from "@/infrastructure/api/fastify/routes/product-module/products/get-products.route";
import { UpdateProductRoute } from "@/infrastructure/api/fastify/routes/product-module/products/update-product.route";
import { CreateTaxRoute } from "@/infrastructure/api/fastify/routes/product-module/taxes/create-tax.route";
import { GetTaxByIdRoute } from "@/infrastructure/api/fastify/routes/product-module/taxes/get-tax-by-id.route";
import { GetTaxesRoute } from "@/infrastructure/api/fastify/routes/product-module/taxes/get-taxes.route";
import { UpdateTaxRoute } from "@/infrastructure/api/fastify/routes/product-module/taxes/update-tax.route";
import type { Policy } from "@/infrastructure/api/api";
import type { Route } from "@/infrastructure/api/fastify/routes/route";
import type { Usecases } from "./usecases.factory";

export function makeRoutes(usecases: Usecases): Record<Policy, Route[]> {
  return {
    UNAUTHENTICATED: [
      SignInRoute.create(usecases.userLoginUsecase),
      LogoutRoute.create(),
    ],
    USERAUTHENTICATED: [
      UserSessionInfoRoute.create(usecases.userSessionInfoUsecase),
      CreateModuleRoute.create(usecases.createModuleUsecase),
      GetModuleByIdRoute.create(usecases.findModuleByIdUsecase),
      GetModulesRoute.create(usecases.listModuleUsecase),
      UpdateModuleRoute.create(usecases.updateModuleUsecase),
      CreatePermissionMethodRoute.create(usecases.createPermissionMethodUsecase),
      GetPermissionMethodByIdRoute.create(usecases.findPermissionMethodByIdUseCase),
      GetPermissionMethodsRoute.create(usecases.listPermissionMethodUsecase),
      UpdatePermissionMethodRoute.create(usecases.updatePermissionMethodUsecase),
      CreatePermissionRoute.create(usecases.createPermissionUsecase),
      GetPermissionByIdRoute.create(usecases.findPermissionUsecase),
      GetPermissionsRoute.create(usecases.listPermissionUsecase),
      UpdatePermissionRoute.create(usecases.updatePermissionUsecase),
      CreateUserRoute.create(usecases.createUserUsecase),
      GetUserByIdRoute.create(usecases.findUserByUsernameUsecase),
      GetUserByUsernameRoute.create(usecases.findUserByUsernameUsecase),
      GetUsersRoute.create(usecases.listUserUsecase),
      UpdateUserRoute.create(usecases.updateUserUsecase),
      BranchTokenRoute.create(usecases.branchTokenUsecase),
      CreateBranchRoute.create(usecases.createBranchUsecase),
      GetBranchByCompanyFkAndBranchOrderRoute.create(usecases.findBranchByCompanyFkAndBranchOrderUsecase),
      GetBranchByIdRoute.create(usecases.findBranchByIdUsecase),
      GetBranchesRoute.create(usecases.listBranchUsecase),
      UpdateBranchRoute.create(usecases.updateBranchUsecase),
      CreateCompanyRoute.create(usecases.createCompanyUsecase),
      GetCompaniesRoute.create(usecases.listCompanyUsecase),
      GetCompanyByIdRoute.create(usecases.findCompanyByIdUsecase),
      GetCompanyByRootRoute.create(usecases.findCompanyByRootUsecase),
      UpdateCompanyRoute.create(usecases.updateCompanyUsecase),
      CreateEmploymentRoute.create(usecases.createEmploymentUsecase),
      GetEmploymentByUserFkAndCompanyFkRoute.create(usecases.findEmploymentByUserFkAndCompanyFkUsecase),
      GetEmploymentsRoute.create(usecases.listEmploymentUsecase),
      UpdateEmploymentRoute.create(usecases.updateEmploymentUsecase),
    ],
    AUTHENTICATED: [
      PromptRoute.create(usecases.promptUsecase),
      CreateCashierSessionRoute.create(usecases.createCashierSessionUsecase),
      GetCashierSessionByIdRoute.create(usecases.findCashierSessionByIdUsecase),
      GetCashierSessionsRoute.create(usecases.listCashierSessionUsecase),
      GetLastCashierSessionByUserForeignIdRoute.create(usecases.findLastCashierSessionByUserForeignIdUsecase),
      UpdateCashierSessionRoute.create(usecases.updateCashierSessionUsecase),
      CreateCashierTransactionRoute.create(usecases.createCashierTransactionUsecase),
      GetCashierTransactionByIdRoute.create(usecases.findCashierTransactionByIdUsecase),
      GetCashierTransactionsRoute.create(usecases.listCashierTransactionsUsecase),
      UpdateCashierTransactionRoute.create(usecases.updateCashierTransactionUsecase),
      CreatePaymentItemRoute.create(usecases.createPaymentItemUsecase),
      DeletePaymentItemRoute.create(usecases.deletePaymentItemUsecase),
      GetPaymentItemByIdRoute.create(usecases.findPaymentItemByIdUsecase),
      GetPaymentItemsRoute.create(usecases.listPaymentItemUsecase),
      UpdatePaymentItemRoute.create(usecases.updatePaymentItemUsecase),
      CreatePaymentMethodRoute.create(usecases.createPaymentTypeUsecase),
      GetPaymentMethodByIdRoute.create(usecases.findPaymentMethodByIdUsecase),
      GetPaymentMethodsRoute.create(usecases.listPaymentMethodUsecase),
      UpdatePaymentMethodRoute.create(usecases.createPaymentMethodUsecase),
      CreatePaymentRoute.create(usecases.createPaymentUsecase),
      GetPaymentByIdRoute.create(usecases.findPaymentByIdUsecase),
      GetPaymentsRoute.create(usecases.listPaymentUsecase),
      UpdatePaymentRoute.create(usecases.updatePaymentUsecase),
      CreateTransactionMethodRoute.create(usecases.createTransactionMethodUsecase),
      GetTransactionMethodByIdRoute.create(usecases.findTransactionMethodByIdUsecase),
      GetTransactionMethodsRoute.create(usecases.listTransactionMethodUsecase),
      UpdateTransactionMethodRoute.create(usecases.updateTransactionMethodUsecase),
      CreateBankAccountRoute.create(usecases.createBankAccountUsecase),
      GetBankAccountByIdRoute.create(usecases.findBankAccountByIdUsecase),
      GetBankAccountsRoute.create(usecases.listBankAccountUsecase),
      UpdateBankAccountRoute.create(usecases.updateBankAccountUsecase),
      CreateDepositRoute.create(usecases.createDepositUsecase),
      GetDepositByIdRoute.create(usecases.findDepositByIdUsecase),
      GetDepositsRoute.create(usecases.listDepositUsecase),
      UpdateDepositRoute.create(usecases.updateDepositUsecase),
      CreateInvoiceItemRoute.create(usecases.createInvoiceItemUsecase),
      DeleteInvoiceItemRoute.create(usecases.deleteInvoiceItemUsecase),
      GetInvoiceItemByIdRoute.create(usecases.findInvoiceItemByIdUsecase),
      GetInvoiceItemsRoute.create(usecases.listInvoiceItemUsecase),
      UpdateInvoiceItemRoute.create(usecases.updateInvoiceItemUsecase),
      CreateInvoiceByOrderRoute.create(usecases.createInvoiceByOrderUsecase),
      CreateInvoiceRoute.create(usecases.createInvoiceUsecase),
      GetInvoiceByIdRoute.create(usecases.findInvoiceByIdUsecase),
      GetInvoicesByProductRoute.create(usecases.listInvoiceByProductUsecase),
      GetInvoicesRoute.create(usecases.listInvoiceUsecase),
      UpdateInvoiceRoute.create(usecases.updateInvoiceUsecase),
      CreateOperationRoute.create(usecases.createOperationUsecase),
      GetOperationByIdRoute.create(usecases.findOperationByIdUsecase),
      GetOperationsRoute.create(usecases.listOperationUsecase),
      UpdateOperationRoute.create(usecases.updateOperationUsecase),
      CreateOrderItemRoute.create(usecases.createOrderItemUsecase),
      DeleteOrderItemRoute.create(usecases.deleteOrderItemUsecase),
      GetOrderItemByIdRoute.create(usecases.findOrderItemByIdUsecase),
      GetOrderItemsRoute.create(usecases.listOrderItemUsecase),
      UpdateOrderItemRoute.create(usecases.updateOrderItemUsecase),
      CreateOrderRoute.create(usecases.createOrderUsecase),
      GetOrderByIdRoute.create(usecases.findOrderByIdUsecase),
      GetOrdersWithoutInvoiceRoute.create(usecases.listOrderWithoutInvoiceUsecase),
      GetOrdersRoute.create(usecases.listOrderUsecase),
      UpdateOrderRoute.create(usecases.updateOrderUsecase),
      CreateSellerRoute.create(usecases.createSellerUsecase),
      GetSellerByDocumentRoute.create(usecases.findSellerByDocumentUsecase),
      GetSellerByIdRoute.create(usecases.findSellerByIdUsecase),
      GetSellersRoute.create(usecases.listSellerUsecase),
      UpdateSellerRoute.create(usecases.updateSellerUsecase),
      CreatePartnerItemRoute.create(usecases.createPartnerItemUsecase),
      GetPartnerItemByIdRoute.create(usecases.findPartnerItemByIdUsecase),
      GetPartnerItemsRoute.create(usecases.listPartnerItemUsecase),
      UpdatePartnerItemRoute.create(usecases.updatePartnerItemUsecase),
      CreatePartnerTypeRoute.create(usecases.createPartnerTypeUsecase),
      GetPartnerTypeByIdRoute.create(usecases.findPartnerTypeByIdUsecase),
      GetPartnerTypesRoute.create(usecases.listPartnerTypeUsecase),
      UpdatePartnerTypeRoute.create(usecases.updatePartnerTypeUsecase),
      CreatePartnerRoute.create(usecases.createPartnerUsecase),
      GetPartnerByDocumentRoute.create(usecases.findPartnerByDocumentUsecase),
      GetPartnerByIdRoute.create(usecases.findPartnerByIdUsecase),
      GetPartnersRoute.create(usecases.listPartnerUsecase),
      UpdatePartnerRoute.create(usecases.updatePartnerUsecase),
      CreateProductTypeRoute.create(usecases.createProductTypeUsecase),
      GetProductTypeByIdRoute.create(usecases.findProductTypeByIdUsecase),
      GetProductTypesRoute.create(usecases.listProductTypeUsecase),
      UpdateProductTypeRoute.create(usecases.updateProductTypeUsecase),
      CreateProductRoute.create(usecases.createProductUsecase),
      GetProductByIdRoute.create(usecases.findProductByCodeUsecase),
      GetLastProductCodeRoute.create(usecases.findLastProductCodeUsecase),
      GetProductByCodeRoute.create(usecases.findProductByCodeUsecase),
      GetProductsRoute.create(usecases.listProductUsecase),
      UpdateProductRoute.create(usecases.updateProductUsecase),
      CreateTaxRoute.create(usecases.createTaxUsecase),
      GetTaxByIdRoute.create(usecases.findTaxByIdUsecase),
      GetTaxesRoute.create(usecases.listTaxUsecase),
      UpdateTaxRoute.create(usecases.updateTaxUsecase),
    ],
  };
}
