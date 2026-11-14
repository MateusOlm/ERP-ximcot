import { UserLoginUsecase } from "@/usecases/auth-usecases/user-login.usecase";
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
import { CreateInvoicePartners } from "@/usecases/invoice-partners-usecases/create-invoice-partners.usecase";
import { FindInvoicePartnersById } from "@/usecases/invoice-partners-usecases/find-invoice-partners-by-id";
import { ListInvoicePartners } from "@/usecases/invoice-partners-usecases/list-invoice-partners.usecase";
import { UpdateInvoicePartners } from "@/usecases/invoice-partners-usecases/update-invoice-partners.usecase";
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

export function makeUsecases(gateways: Gateways, encryptPassword: EncryptPassword) {
  return {
    userLoginUsecase: UserLoginUsecase.create(gateways.userGateway, encryptPassword),
    createBankAccountUsecase: CreateBankAccountUsecase.create(
      gateways.bankAccountGateway,
      gateways.branchGateway,
    ),
    findBankAccountByIdUsecase: FindBankAccountByIdUsecase.create(gateways.bankAccountGateway),
    listBankAccountUsecase: ListBankAccountUsecase.create(gateways.bankAccountGateway),
    updateBankAccountUsecase: UpdateBankAccountUsecase.create(
      gateways.bankAccountGateway,
      gateways.branchGateway,
    ),
    createBranchUsecase: CreateBranchUsecase.create(gateways.branchGateway),
    findBranchByIdUsecase: FindBranchByIdUsecase.create(gateways.branchGateway),
    findBranchByCompanyFkAndBranchOrderUsecase: FindBranchByCompanyFkAndBranchOrderUsecase.create(
      gateways.branchGateway,
    ),
    listBranchUsecase: ListBranchUsecase.create(gateways.branchGateway),
    updateBranchUsecase: UpdateBranchUsecase.create(gateways.branchGateway),
    createCashierSessionUsecase: CreateCashierSessionUsecase.create(
      gateways.cashierSessionGateway,
      gateways.userGateway,
      gateways.branchGateway,
    ),
    findCashierSessionByIdUsecase: FindCashierSessionByIdUsecase.create(
      gateways.cashierSessionGateway,
      gateways.userGateway,
    ),
    findLastCashierSessionByUserForeignIdUsecase: FindLastCashierSessionByUserForeignIdUsecase.create(
      gateways.cashierSessionGateway,
      gateways.userGateway,
    ),
    listCashierSessionUsecase: ListCashierSessionUsecase.create(gateways.cashierSessionGateway),
    updateCashierSessionUsecase: UpdateCashierSessionUsecase.create(
      gateways.cashierSessionGateway,
      gateways.userGateway,
      gateways.branchGateway,
    ),
    createCashierTransactionUsecase: CreateCashierTransactionUsecase.create(
      gateways.cashierTransactionGateway,
    ),
    findCashierTransactionByIdUsecase: FindCashierTransactionByIdUsecase.create(
      gateways.cashierTransactionGateway,
    ),
    listCashierTransactionsUsecase: ListCashierTransactionsUsecase.create(
      gateways.cashierTransactionGateway,
    ),
    updateCashierTransactionUsecase: UpdateCashierTransactionUsecase.create(
      gateways.cashierTransactionGateway,
    ),
    createCompanyUsecase: CreateCompanyUsecase.create(gateways.companyGateway),
    findCompanyByIdUsecase: FindCompanyByIdUsecase.create(gateways.companyGateway),
    findCompanyByRootUsecase: FindCompanyByRootUsecase.create(gateways.companyGateway),
    listCompanyUsecase: ListCompanyUsecase.create(gateways.companyGateway),
    updateCompanyUsecase: UpdateCompanyUsecase.create(gateways.companyGateway),
    createDepositUsecase: CreateDepositUsecase.create(
      gateways.depositGateway,
      gateways.branchGateway,
    ),
    findDepositByIdUsecase: FindDepositByIdUsecase.create(gateways.depositGateway),
    listDepositUsecase: ListDepositUsecase.create(gateways.depositGateway),
    updateDepositUsecase: UpdateDepositUsecase.create(
      gateways.depositGateway,
      gateways.branchGateway,
    ),
    createEmploymentUsecase: CreateEmploymentUsecase.create(gateways.employmentGateway),
    findEmploymentByUserFkAndCompanyFkUsecase: FindEmploymentByUserFkAndCompanyFkUsecase.create(
      gateways.employmentGateway,
    ),
    listEmploymentUsecase: ListEmploymentUsecase.create(gateways.employmentGateway),
    updateEmploymentUsecase: UpdateEmploymentUsecase.create(gateways.employmentGateway),
    createInvoiceItemUsecase: CreateInvoiceItemUsecase.create(
      gateways.invoiceItemGateway,
      gateways.productGateway,
      gateways.depositGateway,
      gateways.invoiceGateway,
    ),
    findInvoiceItemByIdUsecase: FindInvoiceItemByIdUsecase.create(gateways.invoiceItemGateway),
    listInvoiceItemUsecase: ListInvoiceItemUsecase.create(gateways.invoiceItemGateway),
    updateInvoiceItemUsecase: UpdateInvoiceItemUsecase.create(
      gateways.invoiceItemGateway,
      gateways.productGateway,
      gateways.depositGateway,
      gateways.invoiceGateway,
    ),
    createInvoicePartners: CreateInvoicePartners.create(
      gateways.invoicePartnerGateway,
      gateways.invoiceGateway,
      gateways.partnerGateway,
    ),
    findInvoicePartnersById: FindInvoicePartnersById.create(gateways.invoicePartnerGateway),
    listInvoicePartners: ListInvoicePartners.create(gateways.invoicePartnerGateway),
    updateInvoicePartners: UpdateInvoicePartners.create(
      gateways.invoicePartnerGateway,
      gateways.invoiceGateway,
      gateways.partnerGateway,
    ),
    createInvoiceUsecase: CreateInvoiceUsecase.create(
      gateways.invoiceGateway,
      gateways.operationGateway,
      gateways.invoicePartnerGateway,
      gateways.partnerGateway,
      gateways.branchGateway,
      gateways.orderGateway,
      gateways.paymentGateway,
    ),
    findInvoiceByIdUsecase: FindInvoiceByIdUsecase.create(gateways.invoiceGateway),
    listInvoiceUsecase: ListInvoiceUsecase.create(gateways.invoiceGateway),
    updateInvoiceUsecase: UpdateInvoiceUsecase.create(
      gateways.invoiceGateway,
      gateways.operationGateway,
      gateways.partnerGateway,
      gateways.branchGateway,
      gateways.orderGateway,
      gateways.paymentGateway,
    ),
    createModuleUsecase: CreateModuleUsecase.create(gateways.moduleGateway),
    findModuleByIdUsecase: FindModuleByIdUsecase.create(gateways.moduleGateway),
    listModuleUsecase: ListModuleUsecase.create(gateways.moduleGateway),
    updateModuleUsecase: UpdateModuleUsecase.create(gateways.moduleGateway),
    createOperationUsecase: CreateOperationUsecase.create(gateways.operationGateway),
    findOperationByIdUsecase: FindOperationByIdUsecase.create(gateways.operationGateway),
    listOperationUsecase: ListOperationUsecase.create(gateways.operationGateway),
    updateOperationUsecase: UpdateOperationUsecase.create(gateways.operationGateway),
    createOrderItemUsecase: CreateOrderItemUsecase.create(
      gateways.orderItemsGateway,
      gateways.productGateway,
      gateways.orderGateway,
    ),
    findOrderItemByIdUsecase: FindOrderItemByIdUsecase.create(
      gateways.orderItemsGateway,
      gateways.productGateway,
    ),
    listOrderItemUsecase: ListOrderItemUsecase.create(gateways.orderItemsGateway),
    updateOrderItemUsecase: UpdateOrderItemUsecase.create(
      gateways.orderItemsGateway,
      gateways.productGateway,
      gateways.orderGateway,
    ),
    createOrderUsecase: CreateOrderUsecase.create(
      gateways.orderGateway,
      gateways.sellerGateway,
      gateways.clientGateway,
      gateways.operationGateway,
      gateways.branchGateway,
    ),
    findOrderByIdUsecase: FindOrderByIdUsecase.create(gateways.orderGateway),
    listOrderUsecase: ListOrderUsecase.create(gateways.orderGateway),
    updateOrderUsecase: UpdateOrderUsecase.create(
      gateways.orderGateway,
      gateways.invoiceGateway,
      gateways.sellerGateway,
      gateways.clientGateway,
      gateways.operationGateway,
      gateways.orderItemsGateway,
    ),
    createPartnerItemUsecase: CreatePartnerItemUsecase.create(
      gateways.partnerItemGateway,
      gateways.partnerTypeGateway,
      gateways.partnerGateway,
    ),
    findPartnerItemByIdUsecase: findPartnerItemByIdUsecase.create(gateways.partnerItemGateway),
    listPartnerItemUsecase: ListPartnerItemUsecase.create(gateways.partnerItemGateway),
    updatePartnerItemUsecase: UpdatePartnerItemUsecase.create(
      gateways.partnerItemGateway,
      gateways.partnerTypeGateway,
      gateways.partnerGateway,
    ),
    createPartnerTypeUsecase: CreatePartnerTypeUsecase.create(gateways.partnerTypeGateway),
    findPartnerTypeByIdUsecase: findPartnerTypeByIdUsecase.create(gateways.partnerTypeGateway),
    listPartnerTypeUsecase: ListPartnerTypeUsecase.create(gateways.partnerTypeGateway),
    updatePartnerTypeUsecase: UpdatePartnerTypeUsecase.create(gateways.partnerTypeGateway),
    createPartnerUsecase: CreatePartnerUsecase.create(
      gateways.partnerGateway,
      gateways.partnerTypeGateway,
    ),
    findPartnerByDocumentUsecase: FindPartnerByDocumentUsecase.create(gateways.partnerGateway),
    findPartnerByIdUsecase: FindPartnerByIdUsecase.create(gateways.partnerGateway),
    listPartnerUsecase: ListPartnerUsecase.create(gateways.partnerGateway),
    updatePartnerUsecase: UpdatePartnerUsecase.create(gateways.partnerGateway),
    createPaymentItemUsecase: CreatePaymentItemUsecase.create(
      gateways.paymentItemGateway,
      gateways.paymentMethodGateway,
    ),
    findPaymentItemByIdUsecase: FindPaymentItemByIdUsecase.create(gateways.paymentItemGateway),
    listPaymentItemUsecase: ListPaymentItemUsecase.create(gateways.paymentItemGateway),
    updatePaymentItemUsecase: UpdatePaymentItemUsecase.create(
      gateways.paymentItemGateway,
      gateways.paymentMethodGateway,
    ),
    createPaymentTypeUsecase: CreatePaymentTypeUsecase.create(gateways.paymentMethodGateway),
    findPaymentMethodByIdUsecase: FindPaymentMethodByIdUsecase.create(
      gateways.paymentMethodGateway,
    ),
    listPaymentMethodUsecase: ListPaymentMethodUsecase.create(gateways.paymentMethodGateway),
    createPaymentMethodUsecase: CreatePaymentMethodUsecase.create(gateways.paymentMethodGateway),
    createPaymentUsecase: CreatePaymentUsecase.create(
      gateways.paymentGateway,
      gateways.bankAccountGateway,
      gateways.cashierSessionGateway,
      gateways.invoiceGateway,
      gateways.branchGateway,
      gateways.userGateway,
    ),
    findPaymentByIdUsecase: FindPaymentByIdUsecase.create(gateways.paymentGateway),
    listPaymentUsecase: ListPaymentUsecase.create(gateways.paymentGateway),
    updatePaymentUsecase: UpdatePaymentUsecase.create(
      gateways.paymentGateway,
      gateways.bankAccountGateway,
      gateways.cashierSessionGateway,
      gateways.invoiceGateway,
      gateways.branchGateway,
    ),
    createPermissionMethodUsecase: CreatePermissionMethodUsecase.create(
      gateways.permissionMethodGateway,
    ),
    findPermissionMethodByIdUseCase: FindPermissionMethodByIdUseCase.create(
      gateways.permissionMethodGateway,
    ),
    listPermissionMethodUsecase: ListPermissionMethodUsecase.create(
      gateways.permissionMethodGateway,
    ),
    updatePermissionMethodUsecase: UpdatePermissionMethodUsecase.create(
      gateways.permissionMethodGateway,
    ),
    createPermissionUsecase: CreatePermissionUsecase.create(
      gateways.permissionGateway,
      gateways.moduleGateway,
      gateways.permissionMethodGateway,
    ),
    findPermissionUsecase: FindPermissionUsecase.create(gateways.permissionGateway),
    listPermissionUsecase: ListPermissionUsecase.create(gateways.permissionGateway),
    updatePermissionUsecase: UpdatePermissionUsecase.create(
      gateways.permissionGateway,
      gateways.moduleGateway,
      gateways.permissionMethodGateway,
    ),
    createProductTypeUsecase: CreateProductTypeUsecase.create(gateways.productTypeGateway),
    findProductTypeByIdUsecase: FindProductTypeByIdUsecase.create(gateways.productTypeGateway),
    listProductTypeUsecase: ListProductTypeUsecase.create(gateways.productTypeGateway),
    updateProductTypeUsecase: UpdateProductTypeUsecase.create(gateways.productTypeGateway),
    createProductUsecase: CreateProductUsecase.create(
      gateways.productGateway,
      gateways.manufactorGateway,
      gateways.taxGateway,
      gateways.productTypeGateway,
      gateways.companyGateway,
    ),
    findProductByCodeUsecase: FindProductByCodeUsecase.create(gateways.productGateway),
    listProductUsecase: ListProductUsecase.create(gateways.productGateway),
    updateProductUsecase: UpdateProductUsecase.create(
      gateways.productGateway,
      gateways.manufactorGateway,
      gateways.taxGateway,
      gateways.productTypeGateway,
    ),
    createSellerUsecase: CreateSellerUsecase.create(gateways.sellerGateway),
    findSellerByDocumentUsecase: FindSellerByDocumentUsecase.create(gateways.sellerGateway),
    findSellerByIdUsecase: FindSellerByIdUsecase.create(gateways.sellerGateway),
    listSellerUsecase: ListSellerUsecase.create(gateways.sellerGateway),
    updateSellerUsecase: UpdateSellerUsecase.create(gateways.sellerGateway),
    createTaxUsecase: CreateTaxUsecase.create(gateways.taxGateway),
    findTaxByIdUsecase: FindTaxByIdUsecase.create(gateways.taxGateway),
    listTaxUsecase: ListTaxUsecase.create(gateways.taxGateway),
    updateTaxUsecase: UpdateTaxUsecase.create(gateways.taxGateway),
    createTransactionMethodUsecase: CreateTransactionMethodUsecase.create(
      gateways.transactionMethodGateway,
    ),
    findTransactionMethodByIdUsecase: FindTransactionMethodByIdUsecase.create(
      gateways.transactionMethodGateway,
    ),
    listTransactionMethodUsecase: ListTransactionMethodUsecase.create(
      gateways.transactionMethodGateway,
    ),
    updateTransactionMethodUsecase: UpdateTransactionMethodUsecase.create(
      gateways.transactionMethodGateway,
    ),
    createUserUsecase: CreateUserUsecase.create(gateways.userGateway, encryptPassword),
    findUserByUsernameUsecase: FindUserByUsernameUsecase.create(gateways.userGateway),
    listUserUsecase: ListUserUsecase.create(gateways.userGateway),
    updateUserUsecase: UpdateUserUsecase.create(gateways.userGateway, encryptPassword),
  };
}

export type Usecases = ReturnType<typeof makeUsecases>;
