import { Gemini } from "@/infrastructure/artificial-intelligence/gemini/gemini";
import { PromptUsecase } from "@/usecases/artificial-intelligence-usecase/prompt.usecase";
import { makeGeminiTools } from "./gemini-tools.factory";
import { DeletePaymentItemUsecase } from "@/usecases/payment-item-usecases/delete-payment-item.usecase";
import { DeleteOrderItemUsecase } from "@/usecases/order-item-usescases/delete-order-item.usecase";
import { DeleteInvoiceItemUsecase } from "@/usecases/invoice-item-usecases/delete-invoice-item.usecase";
import { ListOrderWithoutInvoiceUsecase } from "@/usecases/order-usecases/list-order-without-invoice.usecase";
import { ListInvoiceByProductUsecase } from "@/usecases/invoice-usecases/list-invoice-by-product.usecase";
import { CreateInvoiceByOrderUsecase } from "@/usecases/invoice-usecases/create-invoice-by-order.usecase";
import { BranchTokenUsecase } from "@/usecases/auth-usecases/branch-token.usecase";
import { UserLoginUsecase } from "@/usecases/auth-usecases/user-login.usecase";
import { UserSessionInfoUsecase } from "@/usecases/auth-usecases/user-session-info.usecase";
import { CreateBankAccountUsecase } from "@/usecases/bank-account-usecases/create-bank-account.usecase";
import { FindBankAccountByIdUsecase } from "@/usecases/bank-account-usecases/find-bank-account-by-id.usecase";
import { ListBankAccountUsecase } from "@/usecases/bank-account-usecases/list-bank-account.usecase";
import { UpdateBankAccountUsecase } from "@/usecases/bank-account-usecases/update-bank-account.usecase";
import { CreateBranchUsecase } from "@/usecases/branch-usecases/create-branch.usecase";
import { FindBranchByIdUsecase } from "@/usecases/branch-usecases/find-branch-by-id.usecase";
import { FindBranchByCompanyFkAndBranchOrderUsecase } from "@/usecases/branch-usecases/find-by-company-fk-and-branch-order.usecase";
import { ListBranchUsecase } from "@/usecases/branch-usecases/list-branch.usecase";
import { UpdateBranchUsecase } from "@/usecases/branch-usecases/update-branch.usecase";
import { CreateCashierSessionUsecase } from "@/usecases/cashier-session-usecases/create-cashier-session.usecase";
import { FindCashierSessionByIdUsecase } from "@/usecases/cashier-session-usecases/find-cashier-session-by-id.usecase";
import { FindLastCashierSessionByUserForeignIdUsecase } from "@/usecases/cashier-session-usecases/find-last-cashier-session-by-user-fk.usecase";
import { ListCashierSessionUsecase } from "@/usecases/cashier-session-usecases/list-cashier-session.usecase";
import { UpdateCashierSessionUsecase } from "@/usecases/cashier-session-usecases/update-cashier-session.usecase";
import { CreateCashierTransactionUsecase } from "@/usecases/cashier-transaction-usecases/create-cashier-transaction.usecase";
import { FindCashierTransactionByIdUsecase } from "@/usecases/cashier-transaction-usecases/find-cashier-transaction-by-id.usecase";
import { ListCashierTransactionsUsecase } from "@/usecases/cashier-transaction-usecases/list-cashier-transaction.usecase";
import { UpdateCashierTransactionUsecase } from "@/usecases/cashier-transaction-usecases/update-cashier-transaction.usecase";
import { CreateCompanyUsecase } from "@/usecases/company-usecases/create-company.usecase";
import { FindCompanyByIdUsecase } from "@/usecases/company-usecases/find-company-by-id.usecase";
import { FindCompanyByRootUsecase } from "@/usecases/company-usecases/find-company-by-root.usecase";
import { ListCompanyUsecase } from "@/usecases/company-usecases/list-company.usecase";
import { UpdateCompanyUsecase } from "@/usecases/company-usecases/update-company.usecase";
import { CreateDepositUsecase } from "@/usecases/deposit-usecases/create-deposit.usecase";
import { FindDepositByIdUsecase } from "@/usecases/deposit-usecases/find-deposit-by-id.usecase";
import { ListDepositUsecase } from "@/usecases/deposit-usecases/list-deposit.usecase";
import { UpdateDepositUsecase } from "@/usecases/deposit-usecases/update-deposit.usecase";
import { CreateEmploymentUsecase } from "@/usecases/employment-usecases/create-employment.usecase";
import { FindEmploymentByUserFkAndCompanyFkUsecase } from "@/usecases/employment-usecases/find-employment-by-user-fk-and-company-fk.usecase";
import { ListEmploymentUsecase } from "@/usecases/employment-usecases/list-employment.usecase";
import { UpdateEmploymentUsecase } from "@/usecases/employment-usecases/update-employment.usecase";
import { CreateInvoiceItemUsecase } from "@/usecases/invoice-item-usecases/create-invoice-item.usecase";
import { FindInvoiceItemByIdUsecase } from "@/usecases/invoice-item-usecases/find-invoice-item-by-id.usecase";
import { ListInvoiceItemUsecase } from "@/usecases/invoice-item-usecases/list-invoice-item.usecase";
import { UpdateInvoiceItemUsecase } from "@/usecases/invoice-item-usecases/update-invoice-item.usecase";
import { CreateInvoiceUsecase } from "@/usecases/invoice-usecases/create-invoice.usecase";
import { FindInvoiceByIdUsecase } from "@/usecases/invoice-usecases/find-invoice-by-id";
import { ListInvoiceUsecase } from "@/usecases/invoice-usecases/list-invoice.usecase";
import { UpdateInvoiceUsecase } from "@/usecases/invoice-usecases/update-invoice.usecase";
import { CreateModuleUsecase } from "@/usecases/module-usecases/create-module.usecase";
import { FindModuleByIdUsecase } from "@/usecases/module-usecases/find-module-by-id.usecase";
import { ListModuleUsecase } from "@/usecases/module-usecases/list-module.usecase";
import { UpdateModuleUsecase } from "@/usecases/module-usecases/update-module.usecase";
import { CreateOperationUsecase } from "@/usecases/operation-usecases/create-operation.usecase";
import { FindOperationByIdUsecase } from "@/usecases/operation-usecases/find-operation-by-id.usecase";
import { ListOperationUsecase } from "@/usecases/operation-usecases/list-operation.usecase";
import { UpdateOperationUsecase } from "@/usecases/operation-usecases/update-operation.usecase";
import { CreateOrderItemUsecase } from "@/usecases/order-item-usescases/create-order-item.usecase";
import { FindOrderItemByIdUsecase } from "@/usecases/order-item-usescases/find-order-item-by-id.usecase";
import { ListOrderItemUsecase } from "@/usecases/order-item-usescases/list-order-item.usecase";
import { UpdateOrderItemUsecase } from "@/usecases/order-item-usescases/update-order-item.usecase";
import { CreateOrderUsecase } from "@/usecases/order-usecases/create-order.usecase";
import { FindOrderByIdUsecase } from "@/usecases/order-usecases/find-order-by-id.usecase";
import { ListOrderUsecase } from "@/usecases/order-usecases/list-order.usecase";
import { UpdateOrderUsecase } from "@/usecases/order-usecases/update-order.usecase";
import { CreatePartnerItemUsecase } from "@/usecases/partner-item-usecases/create-partner-item.usecase";
import { findPartnerItemByIdUsecase } from "@/usecases/partner-item-usecases/find-partner-item-by-id.usecase";
import { ListPartnerItemUsecase } from "@/usecases/partner-item-usecases/list-partner-item.usecase";
import { UpdatePartnerItemUsecase } from "@/usecases/partner-item-usecases/update-partner-item.usecase";
import { CreatePartnerTypeUsecase } from "@/usecases/partner-type-usecases/create-partner-type.usecase";
import { findPartnerTypeByIdUsecase } from "@/usecases/partner-type-usecases/find-partner-type-by-id.usecase";
import { ListPartnerTypeUsecase } from "@/usecases/partner-type-usecases/list-partner-type.usecase";
import { UpdatePartnerTypeUsecase } from "@/usecases/partner-type-usecases/update-partner-type.usecase";
import { CreatePartnerUsecase } from "@/usecases/partner-usecases/create-partner.usecase";
import { FindPartnerByDocumentUsecase } from "@/usecases/partner-usecases/find-partner-by-document.usecase";
import { FindPartnerByIdUsecase } from "@/usecases/partner-usecases/find-partner-by-id.usecase";
import { ListPartnerUsecase } from "@/usecases/partner-usecases/list-partner.usecase";
import { UpdatePartnerUsecase } from "@/usecases/partner-usecases/update-partner.usecase";
import { CreatePaymentItemUsecase } from "@/usecases/payment-item-usecases/create-payment-item.usecase";
import { FindPaymentItemByIdUsecase } from "@/usecases/payment-item-usecases/find-payment-item-by-id.usecase";
import { ListPaymentItemUsecase } from "@/usecases/payment-item-usecases/list-payment-item.usecase";
import { UpdatePaymentItemUsecase } from "@/usecases/payment-item-usecases/update-payment-item.usecase";
import { CreatePaymentTypeUsecase } from "@/usecases/payment-method-usecases/create-method-type.usecase";
import { FindPaymentMethodByIdUsecase } from "@/usecases/payment-method-usecases/find-payment-method-by-id.usecase";
import { ListPaymentMethodUsecase } from "@/usecases/payment-method-usecases/list-payment-method.usecase";
import { CreatePaymentMethodUsecase } from "@/usecases/payment-method-usecases/update-payment-method.usecase";
import { CreatePaymentUsecase } from "@/usecases/payment-usecases/create-payment.usecase";
import { FindPaymentByIdUsecase } from "@/usecases/payment-usecases/find-payment-by-id.usecase";
import { ListPaymentUsecase } from "@/usecases/payment-usecases/list-payment.usecase";
import { UpdatePaymentUsecase } from "@/usecases/payment-usecases/update-payment.usecase";
import { CreatePermissionMethodUsecase } from "@/usecases/permission-method-usecases/create-permission-method.usecase";
import { FindPermissionMethodByIdUseCase } from "@/usecases/permission-method-usecases/find-permission-method-by-id.usecase";
import { ListPermissionMethodUsecase } from "@/usecases/permission-method-usecases/list-permission-method.usecase";
import { UpdatePermissionMethodUsecase } from "@/usecases/permission-method-usecases/update-permission-method.usecase";
import { CreatePermissionUsecase } from "@/usecases/permission-usecases/create-permission.usecase";
import { FindPermissionUsecase } from "@/usecases/permission-usecases/find-permission-by-id.usecase";
import { ListPermissionUsecase } from "@/usecases/permission-usecases/list-permission.usecase";
import { UpdatePermissionUsecase } from "@/usecases/permission-usecases/update-permission.usecase";
import { CreateProductTypeUsecase } from "@/usecases/product-type-usecases/create-product-type.usecase";
import { FindProductTypeByIdUsecase } from "@/usecases/product-type-usecases/find-product-type-by-id.usecase";
import { ListProductTypeUsecase } from "@/usecases/product-type-usecases/list-product-type.usecase";
import { UpdateProductTypeUsecase } from "@/usecases/product-type-usecases/update-product-type.usecase";
import { CreateProductUsecase } from "@/usecases/product-usecases/create-product.usecase";
import { FindLastProductCodeUsecase } from "@/usecases/product-usecases/find-last-product-code";
import { FindProductByCodeUsecase } from "@/usecases/product-usecases/find-product-by-code.usecase";
import { ListProductUsecase } from "@/usecases/product-usecases/list-product.usecase";
import { UpdateProductUsecase } from "@/usecases/product-usecases/update-product.usecase";
import { CreateSellerUsecase } from "@/usecases/seller-usecases/create-seller.usecase";
import { FindSellerByDocumentUsecase } from "@/usecases/seller-usecases/find-seller-by-document.usecase";
import { FindSellerByIdUsecase } from "@/usecases/seller-usecases/find-seller-by-id.usecase";
import { ListSellerUsecase } from "@/usecases/seller-usecases/list-seller.usecase";
import { UpdateSellerUsecase } from "@/usecases/seller-usecases/update-seller.usecase";
import { CreateTaxUsecase } from "@/usecases/tax-usecases/create-tax.usecase";
import { FindTaxByIdUsecase } from "@/usecases/tax-usecases/find-tax-by-id.usecase";
import { ListTaxUsecase } from "@/usecases/tax-usecases/list-tax.usecase";
import { UpdateTaxUsecase } from "@/usecases/tax-usecases/update-tax.usecase";
import { CreateTransactionMethodUsecase } from "@/usecases/transaction-method-usecases/create-transaction-method.usecase";
import { FindTransactionMethodByIdUsecase } from "@/usecases/transaction-method-usecases/find-transaction-method-by-id.usecase";
import { ListTransactionMethodUsecase } from "@/usecases/transaction-method-usecases/list-transactions-method.usecase";
import { UpdateTransactionMethodUsecase } from "@/usecases/transaction-method-usecases/update-transaction-method.usecase";
import { CreateUserUsecase } from "@/usecases/user-usecases/create-user.usecase";
import { FindUserByUsernameUsecase } from "@/usecases/user-usecases/find-user-by-username.usecase";
import { ListUserUsecase } from "@/usecases/user-usecases/list-user.usecase";
import { UpdateUserUsecase } from "@/usecases/user-usecases/update-user.usecase";
import type { EncryptPassword } from "@/infrastructure/security/encrypt-password";
import type { Gateways } from "./gateways.factory";

export function makeUsecases(
  gateways: Gateways,
  encryptPassword: EncryptPassword,
) {
  const usecases = {
    branchTokenUsecase: BranchTokenUsecase.create(
      gateways.branchGateway,
      gateways.userGateway,
    ),
    userLoginUsecase: UserLoginUsecase.create(
      gateways.userGateway,
      encryptPassword,
    ),
    userSessionInfoUsecase: UserSessionInfoUsecase.create(gateways.userGateway),
    createBankAccountUsecase: CreateBankAccountUsecase.create(
      gateways.bankAccountGateway,
      gateways.branchGateway,
      gateways.permissionGateway,
    ),
    findBankAccountByIdUsecase: FindBankAccountByIdUsecase.create(
      gateways.bankAccountGateway,
      gateways.permissionGateway,
    ),
    listBankAccountUsecase: ListBankAccountUsecase.create(
      gateways.bankAccountGateway,
      gateways.permissionGateway,
    ),
    updateBankAccountUsecase: UpdateBankAccountUsecase.create(
      gateways.bankAccountGateway,
      gateways.branchGateway,
      gateways.permissionGateway,
    ),
    createBranchUsecase: CreateBranchUsecase.create(
      gateways.branchGateway,
      gateways.permissionGateway,
    ),
    findBranchByIdUsecase: FindBranchByIdUsecase.create(
      gateways.branchGateway,
      gateways.permissionGateway,
    ),
    findBranchByCompanyFkAndBranchOrderUsecase:
      FindBranchByCompanyFkAndBranchOrderUsecase.create(
        gateways.branchGateway,
        gateways.permissionGateway,
      ),
    listBranchUsecase: ListBranchUsecase.create(
      gateways.branchGateway,
      gateways.permissionGateway,
    ),
    updateBranchUsecase: UpdateBranchUsecase.create(
      gateways.branchGateway,
      gateways.permissionGateway,
    ),
    createCashierSessionUsecase: CreateCashierSessionUsecase.create(
      gateways.cashierSessionGateway,
      gateways.userGateway,
      gateways.branchGateway,
      gateways.permissionGateway,
    ),
    findCashierSessionByIdUsecase: FindCashierSessionByIdUsecase.create(
      gateways.cashierSessionGateway,
      gateways.userGateway,
      gateways.permissionGateway,
    ),
    findLastCashierSessionByUserForeignIdUsecase:
      FindLastCashierSessionByUserForeignIdUsecase.create(
        gateways.cashierSessionGateway,
        gateways.userGateway,
        gateways.permissionGateway,
      ),
    listCashierSessionUsecase: ListCashierSessionUsecase.create(
      gateways.cashierSessionGateway,
      gateways.permissionGateway,
    ),
    updateCashierSessionUsecase: UpdateCashierSessionUsecase.create(
      gateways.cashierSessionGateway,
      gateways.userGateway,
      gateways.branchGateway,
      gateways.permissionGateway,
    ),
    createCashierTransactionUsecase: CreateCashierTransactionUsecase.create(
      gateways.cashierTransactionGateway,
      gateways.permissionGateway,
      gateways.cashierSessionGateway,
    ),
    findCashierTransactionByIdUsecase: FindCashierTransactionByIdUsecase.create(
      gateways.cashierTransactionGateway,
      gateways.permissionGateway,
    ),
    listCashierTransactionsUsecase: ListCashierTransactionsUsecase.create(
      gateways.cashierTransactionGateway,
      gateways.permissionGateway,
    ),
    updateCashierTransactionUsecase: UpdateCashierTransactionUsecase.create(
      gateways.cashierTransactionGateway,
      gateways.permissionGateway,
    ),
    createCompanyUsecase: CreateCompanyUsecase.create(
      gateways.companyGateway,
      gateways.permissionGateway,
    ),
    findCompanyByIdUsecase: FindCompanyByIdUsecase.create(
      gateways.companyGateway,
      gateways.permissionGateway,
    ),
    findCompanyByRootUsecase: FindCompanyByRootUsecase.create(
      gateways.companyGateway,
      gateways.permissionGateway,
    ),
    listCompanyUsecase: ListCompanyUsecase.create(
      gateways.companyGateway,
      gateways.permissionGateway,
    ),
    updateCompanyUsecase: UpdateCompanyUsecase.create(
      gateways.companyGateway,
      gateways.permissionGateway,
    ),
    createDepositUsecase: CreateDepositUsecase.create(
      gateways.depositGateway,
      gateways.branchGateway,
      gateways.permissionGateway,
    ),
    findDepositByIdUsecase: FindDepositByIdUsecase.create(
      gateways.depositGateway,
      gateways.permissionGateway,
    ),
    listDepositUsecase: ListDepositUsecase.create(
      gateways.depositGateway,
      gateways.permissionGateway,
    ),
    updateDepositUsecase: UpdateDepositUsecase.create(
      gateways.depositGateway,
      gateways.branchGateway,
      gateways.permissionGateway,
    ),
    createEmploymentUsecase: CreateEmploymentUsecase.create(
      gateways.employmentGateway,
      gateways.branchGateway,
      gateways.permissionGateway,
    ),
    findEmploymentByUserFkAndCompanyFkUsecase:
      FindEmploymentByUserFkAndCompanyFkUsecase.create(
        gateways.employmentGateway,
        gateways.permissionGateway,
      ),
    listEmploymentUsecase: ListEmploymentUsecase.create(
      gateways.employmentGateway,
      gateways.permissionGateway,
    ),
    updateEmploymentUsecase: UpdateEmploymentUsecase.create(
      gateways.employmentGateway,
      gateways.branchGateway,
      gateways.permissionGateway,
    ),
    deleteInvoiceItemUsecase: DeleteInvoiceItemUsecase.create(
      gateways.invoiceItemGateway,
      gateways.permissionGateway,
    ),
    createInvoiceItemUsecase: CreateInvoiceItemUsecase.create(
      gateways.invoiceItemGateway,
      gateways.productGateway,
      gateways.depositGateway,
      gateways.invoiceGateway,
      gateways.permissionGateway,
    ),
    findInvoiceItemByIdUsecase: FindInvoiceItemByIdUsecase.create(
      gateways.invoiceItemGateway,
      gateways.permissionGateway,
    ),
    listInvoiceItemUsecase: ListInvoiceItemUsecase.create(
      gateways.invoiceItemGateway,
      gateways.permissionGateway,
    ),
    updateInvoiceItemUsecase: UpdateInvoiceItemUsecase.create(
      gateways.invoiceItemGateway,
      gateways.productGateway,
      gateways.depositGateway,
      gateways.invoiceGateway,
      gateways.permissionGateway,
    ),
    createInvoiceByOrderUsecase: CreateInvoiceByOrderUsecase.create(
      gateways.invoiceGateway,
      gateways.invoiceItemGateway,
      gateways.partnerGateway,
      gateways.branchGateway,
      gateways.orderGateway,
      gateways.cashierSessionGateway,
      gateways.permissionGateway,
    ),
    createInvoiceUsecase: CreateInvoiceUsecase.create(
      gateways.invoiceGateway,
      gateways.operationGateway,
      gateways.partnerGateway,
      gateways.branchGateway,
      gateways.orderGateway,
      gateways.paymentGateway,
      gateways.permissionGateway,
    ),
    findInvoiceByIdUsecase: FindInvoiceByIdUsecase.create(
      gateways.invoiceGateway,
      gateways.permissionGateway,
    ),
    listInvoiceByProductUsecase: ListInvoiceByProductUsecase.create(gateways.invoiceGateway, gateways.permissionGateway),
    listInvoiceUsecase: ListInvoiceUsecase.create(
      gateways.invoiceGateway,
      gateways.permissionGateway,
    ),
    updateInvoiceUsecase: UpdateInvoiceUsecase.create(
      gateways.invoiceGateway,
      gateways.operationGateway,
      gateways.partnerGateway,
      gateways.branchGateway,
      gateways.orderGateway,
      gateways.paymentGateway,
      gateways.permissionGateway,
    ),
    createModuleUsecase: CreateModuleUsecase.create(
      gateways.moduleGateway,
      gateways.permissionGateway,
    ),
    findModuleByIdUsecase: FindModuleByIdUsecase.create(
      gateways.moduleGateway,
      gateways.permissionGateway,
    ),
    listModuleUsecase: ListModuleUsecase.create(
      gateways.moduleGateway,
      gateways.permissionGateway,
    ),
    updateModuleUsecase: UpdateModuleUsecase.create(
      gateways.moduleGateway,
      gateways.permissionGateway,
    ),
    createOperationUsecase: CreateOperationUsecase.create(
      gateways.operationGateway,
      gateways.permissionGateway,
    ),
    findOperationByIdUsecase: FindOperationByIdUsecase.create(
      gateways.operationGateway,
      gateways.permissionGateway,
    ),
    listOperationUsecase: ListOperationUsecase.create(
      gateways.operationGateway,
      gateways.permissionGateway,
    ),
    updateOperationUsecase: UpdateOperationUsecase.create(
      gateways.operationGateway,
      gateways.permissionGateway,
    ),
    deleteOrderItemUsecase: DeleteOrderItemUsecase.create(
      gateways.orderItemsGateway,
      gateways.permissionGateway,
    ),
    createOrderItemUsecase: CreateOrderItemUsecase.create(
      gateways.orderItemsGateway,
      gateways.productGateway,
      gateways.orderGateway,
      gateways.permissionGateway,
    ),
    findOrderItemByIdUsecase: FindOrderItemByIdUsecase.create(
      gateways.orderItemsGateway,
      gateways.productGateway,
      gateways.permissionGateway,
    ),
    listOrderItemUsecase: ListOrderItemUsecase.create(
      gateways.orderItemsGateway,
      gateways.permissionGateway,
    ),
    updateOrderItemUsecase: UpdateOrderItemUsecase.create(
      gateways.orderItemsGateway,
      gateways.productGateway,
      gateways.orderGateway,
      gateways.permissionGateway,
    ),
    createOrderUsecase: CreateOrderUsecase.create(
      gateways.orderGateway,
      gateways.sellerGateway,
      gateways.clientGateway,
      gateways.operationGateway,
      gateways.depositGateway,
      gateways.branchGateway,
      gateways.permissionGateway,
    ),
    findOrderByIdUsecase: FindOrderByIdUsecase.create(
      gateways.orderGateway,
      gateways.permissionGateway,
    ),
    listOrderWithoutInvoiceUsecase: ListOrderWithoutInvoiceUsecase.create(gateways.orderGateway, gateways.permissionGateway),
    listOrderUsecase: ListOrderUsecase.create(
      gateways.orderGateway,
      gateways.permissionGateway,
    ),
    updateOrderUsecase: UpdateOrderUsecase.create(
      gateways.orderGateway,
      gateways.invoiceGateway,
      gateways.sellerGateway,
      gateways.clientGateway,
      gateways.operationGateway,
      gateways.orderItemsGateway,
      gateways.depositGateway,
      gateways.permissionGateway,
    ),
    createPartnerItemUsecase: CreatePartnerItemUsecase.create(
      gateways.partnerItemGateway,
      gateways.partnerTypeGateway,
      gateways.partnerGateway,
      gateways.permissionGateway,
    ),
    findPartnerItemByIdUsecase: findPartnerItemByIdUsecase.create(
      gateways.partnerItemGateway,
      gateways.permissionGateway,
    ),
    listPartnerItemUsecase: ListPartnerItemUsecase.create(
      gateways.partnerItemGateway,
      gateways.permissionGateway,
    ),
    updatePartnerItemUsecase: UpdatePartnerItemUsecase.create(
      gateways.partnerItemGateway,
      gateways.partnerTypeGateway,
      gateways.partnerGateway,
      gateways.permissionGateway,
    ),
    createPartnerTypeUsecase: CreatePartnerTypeUsecase.create(
      gateways.partnerTypeGateway,
      gateways.permissionGateway,
    ),
    findPartnerTypeByIdUsecase: findPartnerTypeByIdUsecase.create(
      gateways.partnerTypeGateway,
      gateways.permissionGateway,
    ),
    listPartnerTypeUsecase: ListPartnerTypeUsecase.create(
      gateways.partnerTypeGateway,
      gateways.permissionGateway,
    ),
    updatePartnerTypeUsecase: UpdatePartnerTypeUsecase.create(
      gateways.partnerTypeGateway,
      gateways.permissionGateway,
    ),
    createPartnerUsecase: CreatePartnerUsecase.create(
      gateways.partnerGateway,
      gateways.partnerTypeGateway,
      gateways.permissionGateway,
    ),
    findPartnerByDocumentUsecase: FindPartnerByDocumentUsecase.create(
      gateways.partnerGateway,
      gateways.permissionGateway,
    ),
    findPartnerByIdUsecase: FindPartnerByIdUsecase.create(
      gateways.partnerGateway,
      gateways.permissionGateway,
    ),
    listPartnerUsecase: ListPartnerUsecase.create(
      gateways.partnerGateway,
      gateways.permissionGateway,
    ),
    updatePartnerUsecase: UpdatePartnerUsecase.create(
      gateways.partnerGateway,
      gateways.permissionGateway,
    ),
    deletePaymentItemUsecase: DeletePaymentItemUsecase.create(
      gateways.paymentItemGateway,
      gateways.permissionGateway,
    ),
    createPaymentItemUsecase: CreatePaymentItemUsecase.create(
      gateways.paymentItemGateway,
      gateways.paymentMethodGateway,
      gateways.permissionGateway,
    ),
    findPaymentItemByIdUsecase: FindPaymentItemByIdUsecase.create(
      gateways.paymentItemGateway,
      gateways.permissionGateway,
    ),
    listPaymentItemUsecase: ListPaymentItemUsecase.create(
      gateways.paymentItemGateway,
      gateways.permissionGateway,
    ),
    updatePaymentItemUsecase: UpdatePaymentItemUsecase.create(
      gateways.paymentItemGateway,
      gateways.paymentMethodGateway,
      gateways.permissionGateway,
    ),
    createPaymentTypeUsecase: CreatePaymentTypeUsecase.create(
      gateways.paymentMethodGateway,
      gateways.permissionGateway,
    ),
    findPaymentMethodByIdUsecase: FindPaymentMethodByIdUsecase.create(
      gateways.paymentMethodGateway,
      gateways.permissionGateway,
    ),
    listPaymentMethodUsecase: ListPaymentMethodUsecase.create(
      gateways.paymentMethodGateway,
      gateways.permissionGateway,
    ),
    createPaymentMethodUsecase: CreatePaymentMethodUsecase.create(
      gateways.paymentMethodGateway,
      gateways.permissionGateway,
    ),
    createPaymentUsecase: CreatePaymentUsecase.create(
      gateways.paymentGateway,
      gateways.bankAccountGateway,
      gateways.cashierSessionGateway,
      gateways.invoiceGateway,
      gateways.branchGateway,
      gateways.userGateway,
      gateways.permissionGateway,
    ),
    findPaymentByIdUsecase: FindPaymentByIdUsecase.create(
      gateways.paymentGateway,
      gateways.permissionGateway,
    ),
    listPaymentUsecase: ListPaymentUsecase.create(
      gateways.paymentGateway,
      gateways.permissionGateway,
    ),
    updatePaymentUsecase: UpdatePaymentUsecase.create(
      gateways.paymentGateway,
      gateways.bankAccountGateway,
      gateways.cashierSessionGateway,
      gateways.invoiceGateway,
      gateways.branchGateway,
      gateways.userGateway,
      gateways.permissionGateway,
    ),
    createPermissionMethodUsecase: CreatePermissionMethodUsecase.create(
      gateways.permissionMethodGateway,
      gateways.permissionGateway,
    ),
    findPermissionMethodByIdUseCase: FindPermissionMethodByIdUseCase.create(
      gateways.permissionMethodGateway,
      gateways.permissionGateway,
    ),
    listPermissionMethodUsecase: ListPermissionMethodUsecase.create(
      gateways.permissionMethodGateway,
      gateways.permissionGateway,
    ),
    updatePermissionMethodUsecase: UpdatePermissionMethodUsecase.create(
      gateways.permissionMethodGateway,
      gateways.permissionGateway,
    ),
    createPermissionUsecase: CreatePermissionUsecase.create(
      gateways.permissionGateway,
      gateways.moduleGateway,
      gateways.permissionMethodGateway,
      gateways.permissionGateway,
    ),
    findPermissionUsecase: FindPermissionUsecase.create(
      gateways.permissionGateway,
      gateways.permissionGateway,
    ),
    listPermissionUsecase: ListPermissionUsecase.create(
      gateways.permissionGateway,
      gateways.permissionGateway,
    ),
    updatePermissionUsecase: UpdatePermissionUsecase.create(
      gateways.permissionGateway,
      gateways.moduleGateway,
      gateways.permissionMethodGateway,
      gateways.permissionGateway,
    ),
    createProductTypeUsecase: CreateProductTypeUsecase.create(
      gateways.productTypeGateway,
      gateways.permissionGateway,
    ),
    findProductTypeByIdUsecase: FindProductTypeByIdUsecase.create(
      gateways.productTypeGateway,
      gateways.permissionGateway,
    ),
    listProductTypeUsecase: ListProductTypeUsecase.create(
      gateways.productTypeGateway,
      gateways.permissionGateway,
    ),
    updateProductTypeUsecase: UpdateProductTypeUsecase.create(
      gateways.productTypeGateway,
      gateways.permissionGateway,
    ),
    createProductUsecase: CreateProductUsecase.create(
      gateways.productGateway,
      gateways.manufactorGateway,
      gateways.productTypeGateway,
      gateways.companyGateway,
      gateways.permissionGateway,
    ),
    findLastProductCodeUsecase: FindLastProductCodeUsecase.create(
      gateways.productGateway,
      gateways.permissionGateway,
    ),
    findProductByCodeUsecase: FindProductByCodeUsecase.create(
      gateways.productGateway,
      gateways.permissionGateway,
    ),
    listProductUsecase: ListProductUsecase.create(
      gateways.productGateway,
      gateways.permissionGateway,
    ),
    updateProductUsecase: UpdateProductUsecase.create(
      gateways.productGateway,
      gateways.manufactorGateway,
      gateways.productTypeGateway,
      gateways.permissionGateway,
    ),
    createSellerUsecase: CreateSellerUsecase.create(
      gateways.sellerGateway,
      gateways.permissionGateway,
    ),
    findSellerByDocumentUsecase: FindSellerByDocumentUsecase.create(
      gateways.sellerGateway,
      gateways.permissionGateway,
    ),
    findSellerByIdUsecase: FindSellerByIdUsecase.create(
      gateways.sellerGateway,
      gateways.permissionGateway,
    ),
    listSellerUsecase: ListSellerUsecase.create(
      gateways.sellerGateway,
      gateways.permissionGateway,
    ),
    updateSellerUsecase: UpdateSellerUsecase.create(
      gateways.sellerGateway,
      gateways.permissionGateway,
    ),
    createTaxUsecase: CreateTaxUsecase.create(
      gateways.taxGateway,
      gateways.productGateway,
      gateways.permissionGateway,
    ),
    findTaxByIdUsecase: FindTaxByIdUsecase.create(
      gateways.taxGateway,
      gateways.permissionGateway,
    ),
    listTaxUsecase: ListTaxUsecase.create(
      gateways.taxGateway,
      gateways.permissionGateway,
    ),
    updateTaxUsecase: UpdateTaxUsecase.create(
      gateways.taxGateway,
      gateways.permissionGateway,
    ),
    createTransactionMethodUsecase: CreateTransactionMethodUsecase.create(
      gateways.transactionMethodGateway,
      gateways.permissionGateway,
    ),
    findTransactionMethodByIdUsecase: FindTransactionMethodByIdUsecase.create(
      gateways.transactionMethodGateway,
      gateways.permissionGateway,
    ),
    listTransactionMethodUsecase: ListTransactionMethodUsecase.create(
      gateways.transactionMethodGateway,
      gateways.permissionGateway,
    ),
    updateTransactionMethodUsecase: UpdateTransactionMethodUsecase.create(
      gateways.transactionMethodGateway,
      gateways.permissionGateway,
    ),
    createUserUsecase: CreateUserUsecase.create(
      gateways.userGateway,
      encryptPassword,
      gateways.permissionGateway,
    ),
    findUserByUsernameUsecase: FindUserByUsernameUsecase.create(
      gateways.userGateway,
      gateways.permissionGateway,
    ),
    listUserUsecase: ListUserUsecase.create(
      gateways.userGateway,
      gateways.permissionGateway,
    ),
    updateUserUsecase: UpdateUserUsecase.create(
      gateways.userGateway,
      encryptPassword,
      gateways.permissionGateway,
    ),
  };
  return {
    ...usecases,
    promptUsecase: PromptUsecase.create(
      Gemini.create(makeGeminiTools(usecases)),
      gateways.permissionGateway,
      usecases.branchTokenUsecase,
    ),
  };
}

export type Usecases = ReturnType<typeof makeUsecases>;
