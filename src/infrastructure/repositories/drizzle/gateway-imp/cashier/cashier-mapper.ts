import { Module } from "@/domain/entities/access-module/module/module";
import { PermissionMethod } from "@/domain/entities/access-module/permission-method/permission-method";
import { Permission } from "@/domain/entities/access-module/permission/permission";
import { User } from "@/domain/entities/access-module/user/user";
import { CashierSession } from "@/domain/entities/cashier-module/cashier-session/cashier-session";
import { CashierTransaction } from "@/domain/entities/cashier-module/cashier-transaction/cashier-transaction";
import PaymentItem from "@/domain/entities/cashier-module/payment-item/payment-item";
import { PaymentMethod } from "@/domain/entities/cashier-module/payment-method/payment-method";
import { Payment } from "@/domain/entities/cashier-module/payment/payment";
import { TransactionMethod } from "@/domain/entities/cashier-module/transaction-method/transaction-method";
import { BankAccount } from "@/domain/entities/company-module/bank-account/bank-account";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { Company } from "@/domain/entities/company-module/company/company";
import { Employment } from "@/domain/entities/company-module/employment/employment";
import { bankAccountsTable } from "../../schema/bank-account.schema";
import { branchesTable } from "../../schema/branch.schema";
import { cashierSessionsTable } from "../../schema/cashier-session.schema";
import { cashierTransactionsTable } from "../../schema/cashier-transaction.schema";
import { companiesTable } from "../../schema/company.schema";
import { employmentsTable } from "../../schema/employment.schema";
import { modulesTable } from "../../schema/module.schema";
import { paymentItemsTable } from "../../schema/payment-item.schema";
import { paymentMethodsTable } from "../../schema/payment-method.schema";
import { paymentsTable } from "../../schema/payment.schema";
import { permissionMethodsTable } from "../../schema/permission-method.schema";
import { permissionsTable } from "../../schema/permission.schema";
import { transactionMethodsTable } from "../../schema/transaction-method.schema";
import { usersTable } from "../../schema/user.schema";

type CompanyQueryProps = typeof companiesTable.$inferSelect;
type BranchQueryProps = typeof branchesTable.$inferSelect & {
  company: CompanyQueryProps | null;
};
type PermissionQueryProps = typeof permissionsTable.$inferSelect & {
  module: typeof modulesTable.$inferSelect | null;
  permissionMethod: typeof permissionMethodsTable.$inferSelect | null;
};
type EmploymentQueryProps = typeof employmentsTable.$inferSelect & {
  company: CompanyQueryProps | null;
};
type UserQueryProps = typeof usersTable.$inferSelect & {
  permissions: PermissionQueryProps[];
  employments: EmploymentQueryProps[];
};
export type CashierTransactionQueryProps = typeof cashierTransactionsTable.$inferSelect & {
  transactionType: typeof transactionMethodsTable.$inferSelect | null;
};
export type PaymentItemQueryProps = typeof paymentItemsTable.$inferSelect & {
  paymentMethod: typeof paymentMethodsTable.$inferSelect | null;
};
export type PaymentQueryProps = typeof paymentsTable.$inferSelect & {
  paymentItems: PaymentItemQueryProps[];
  bankAccount: (typeof bankAccountsTable.$inferSelect & {
    branch: BranchQueryProps | null;
  }) | null;
  branch: BranchQueryProps | null;
};
export type CashierSessionQueryProps = typeof cashierSessionsTable.$inferSelect & {
  branch: BranchQueryProps | null;
  user: UserQueryProps | null;
  cashierTransactions: CashierTransactionQueryProps[];
  payments: PaymentQueryProps[];
};

function mapCompany(query: CompanyQueryProps): Company {
  return Company.create(query.id, query.name, query.root);
}

export function mapBranch(query: BranchQueryProps): Branch {
  if (!query.company) return undefined as never;
  return Branch.create(query.id, query.name, query.branchOrder, mapCompany(query.company));
}

export function mapCashierTransaction(query: CashierTransactionQueryProps): CashierTransaction {
  if (!query.transactionType) return undefined as never;
  const method = TransactionMethod.create(
    query.transactionType.id,
    query.transactionType.name,
    query.transactionType.isIncome,
    query.transactionType.isNegative,
  );
  return CashierTransaction.create(query.id, query.instant, query.value, method);
}

export function mapPaymentItem(query: PaymentItemQueryProps): PaymentItem {
  if (!query.paymentMethod) return undefined as never;
  return PaymentItem.create(
    query.id,
    query.paymentForeignId,
    query.paymentDate,
    query.installmentPrice,
    query.isPaid,
    PaymentMethod.create(query.paymentMethod.id, query.paymentMethod.method),
  );
}

export function mapPayment(query: PaymentQueryProps): Payment {
  if (!query.bankAccount || !query.bankAccount.branch || !query.branch) {
    return undefined as never;
  }
  const bankBranch = mapBranch(query.bankAccount.branch);
  const bankAccount = BankAccount.create(
    query.bankAccount.id,
    query.bankAccount.bank,
    bankBranch,
  );
  return Payment.create(
    query.id,
    query.instant,
    query.totalValue,
    query.cashierSessionForeignId,
    query.invoiceForeignId,
    query.paymentItems.map(mapPaymentItem),
    bankAccount,
    mapBranch(query.branch),
  );
}

function mapUser(query: UserQueryProps): User {
  const permissions = query.permissions.flatMap((permission) => {
    if (!permission.module || !permission.permissionMethod) return [];
    return [Permission.create(
      permission.userForeignId,
      permission.isEnable,
      Module.create(permission.module.id, permission.module.applicationModule),
      PermissionMethod.create(permission.permissionMethod.id, permission.permissionMethod.method),
    )];
  });
  const employments = query.employments.flatMap((employment) => {
    if (!employment.company) return [];
    return [Employment.create(
      employment.userForeignId,
      employment.isEnable,
      mapCompany(employment.company),
    )];
  });
  return User.create(
    query.id,
    query.username,
    query.document,
    query.email,
    query.telephone,
    query.password,
    permissions,
    employments,
  );
}

export function mapCashierSession(query: CashierSessionQueryProps): CashierSession {
  if (!query.branch || !query.user) return undefined as never;
  return CashierSession.create(
    query.id,
    query.openInstant,
    query.closeInstant,
    query.money,
    query.payments.map(mapPayment),
    query.cashierTransactions.map(mapCashierTransaction),
    mapBranch(query.branch),
    mapUser(query.user),
  );
}
