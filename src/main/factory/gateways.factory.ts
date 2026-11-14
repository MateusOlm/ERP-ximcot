import { ModuleRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/access/module-gateway.imp";
import { PermissionRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/access/permission-gateway.imp";
import { PermissionMethodRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/access/permission-method-gateway.imp";
import { UserRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/access/user-gateway.imp";
import { CashierSessionRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/cashier/cashier-session-gateway.imp";
import { CashierTransactionRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/cashier/cashier-transaction-gateway.imp";
import { PaymentRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/cashier/payment-gateway.imp";
import { PaymentItemRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/cashier/payment-item-gateway.imp";
import { PaymentMethodRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/cashier/payment-method-gateway.imp";
import { TransactionMethodRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/cashier/transaction-method-gateway.imp";
import { BankAccountRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/company/bank-account-gateway.imp";
import { BranchRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/company/branch-gateway.imp";
import { CompanyRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/company/company-gateway.imp";
import { EmploymentRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/company/employment-gateway.imp";
import { DepositRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/invoice/deposit-gateway.imp";
import { InvoiceRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/invoice/invoice-gateway.imp";
import { InvoiceItemRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/invoice/invoice-item-gateway.imp";
import { InvoicePartnerRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/invoice/invoice-partners-gateway.imp";
import { OperationRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/invoice/operation-gateway.imp";
import { OrderRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/order/order-gateway.imp";
import { OrderItemRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/order/order-item-gateway.imp";
import { SellerRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/order/seller-gateway.imp";
import { ClientRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/partner/client-gateway.imp";
import { ManufactorRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/partner/manufactor-gateway.imp";
import { PartnerRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/partner/partner-gateway.imp";
import { PartnerItemRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/partner/partner-item-gateway.imp";
import { PartnerTypeRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/partner/partner-type-gateway.imp";
import { TransporterRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/partner/transporter-gateway.imp";
import { ProductRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/product/product-gateway.imp";
import { ProductTypeRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/product/product-type-gateway.imp";
import { TaxRepositoryDrizzle } from "@/infrastructure/repositories/drizzle/gateway-imp/product/tax-gateway.imp";
import type { DrizzleDB } from "@/infrastructure/repositories/drizzle/drizzle";

export function makeGateways(database: DrizzleDB) {
  return {
    moduleGateway: ModuleRepositoryDrizzle.create(database),
    permissionGateway: PermissionRepositoryDrizzle.create(database),
    permissionMethodGateway: PermissionMethodRepositoryDrizzle.create(database),
    userGateway: UserRepositoryDrizzle.create(database),
    cashierSessionGateway: CashierSessionRepositoryDrizzle.create(database),
    cashierTransactionGateway: CashierTransactionRepositoryDrizzle.create(database),
    paymentGateway: PaymentRepositoryDrizzle.create(database),
    paymentItemGateway: PaymentItemRepositoryDrizzle.create(database),
    paymentMethodGateway: PaymentMethodRepositoryDrizzle.create(database),
    transactionMethodGateway: TransactionMethodRepositoryDrizzle.create(database),
    bankAccountGateway: BankAccountRepositoryDrizzle.create(database),
    branchGateway: BranchRepositoryDrizzle.create(database),
    companyGateway: CompanyRepositoryDrizzle.create(database),
    employmentGateway: EmploymentRepositoryDrizzle.create(database),
    depositGateway: DepositRepositoryDrizzle.create(database),
    invoiceGateway: InvoiceRepositoryDrizzle.create(database),
    invoiceItemGateway: InvoiceItemRepositoryDrizzle.create(database),
    invoicePartnerGateway: InvoicePartnerRepositoryDrizzle.create(database),
    operationGateway: OperationRepositoryDrizzle.create(database),
    orderGateway: OrderRepositoryDrizzle.create(database),
    orderItemsGateway: OrderItemRepositoryDrizzle.create(database),
    sellerGateway: SellerRepositoryDrizzle.create(database),
    clientGateway: ClientRepositoryDrizzle.create(database),
    manufactorGateway: ManufactorRepositoryDrizzle.create(database),
    partnerGateway: PartnerRepositoryDrizzle.create(database),
    partnerItemGateway: PartnerItemRepositoryDrizzle.create(database),
    partnerTypeGateway: PartnerTypeRepositoryDrizzle.create(database),
    transporterGateway: TransporterRepositoryDrizzle.create(database),
    productGateway: ProductRepositoryDrizzle.create(database),
    productTypeGateway: ProductTypeRepositoryDrizzle.create(database),
    taxGateway: TaxRepositoryDrizzle.create(database),
  };
}

export type Gateways = ReturnType<typeof makeGateways>;
