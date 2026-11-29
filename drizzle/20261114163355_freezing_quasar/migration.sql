CREATE TABLE "bank_accounts" (
	"id" char(32) PRIMARY KEY,
	"bank" varchar(100) NOT NULL,
	"branchForeignId" char(32) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "branches" (
	"id" char(32) PRIMARY KEY,
	"name" varchar(150) NOT NULL,
	"branchOrder" varchar(20) NOT NULL,
	"companyForeignId" char(32) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "cashier_sessions" (
	"id" char(32) PRIMARY KEY,
	"openInstant" varchar(30) NOT NULL,
	"closeInstant" varchar(30),
	"money" real NOT NULL,
	"branchForeignId" char(32) NOT NULL,
	"userForeignId" char(32) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "cashier_transactions" (
	"id" char(32) PRIMARY KEY,
	"instant" varchar(30) NOT NULL,
	"value" real NOT NULL,
	"cashierSessionForeignId" char(32),
	"transactionTypeForeignId" char(32) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "companies" (
	"id" char(32) PRIMARY KEY,
	"name" varchar(150) NOT NULL,
	"root" varchar(14) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "deposits" (
	"id" char(32) PRIMARY KEY,
	"name" varchar(100) NOT NULL,
	"branchForeignId" char(32) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "employments" (
	"userForeignId" char(32),
	"companyForeignId" char(32),
	"isEnable" boolean NOT NULL,
	CONSTRAINT "employments_pkey" PRIMARY KEY("userForeignId","companyForeignId")
);
--> statement-breakpoint
CREATE TABLE "invoice_items" (
	"id" char(32) PRIMARY KEY,
	"invoiceForeignId" char(32) NOT NULL,
	"quantity" integer NOT NULL,
	"unitPrice" real NOT NULL,
	"icms" real NOT NULL,
	"ipi" real NOT NULL,
	"depositForeignId" char(32) NOT NULL,
	"productForeignId" char(32) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "invoice_partners" (
	"id" char(32) PRIMARY KEY,
	"inoviceForeignId" char(32) NOT NULL,
	"partnerForeignId" char(32) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "invoices" (
	"id" char(32) PRIMARY KEY,
	"invoiceNumber" integer NOT NULL,
	"freight_type" varchar(30) NOT NULL,
	"orderForeignId" char(32),
	"operationForeignId" char(32) NOT NULL,
	"partnerForeignId" char(32) NOT NULL,
	"transporterForeignId" char(32) NOT NULL,
	"branchForeignId" char(32) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "modules" (
	"id" char(32) PRIMARY KEY,
	"applicationModule" varchar(100) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "operations" (
	"id" char(32) PRIMARY KEY,
	"name" varchar(100) NOT NULL,
	"isInput" boolean NOT NULL
);
--> statement-breakpoint
CREATE TABLE "order_items" (
	"id" char(32) PRIMARY KEY,
	"orderForeignId" char(32) NOT NULL,
	"sellingPrice" real NOT NULL,
	"discount" real NOT NULL,
	"quantity" integer NOT NULL,
	"productForeignId" char(32) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "orders" (
	"id" char(32) PRIMARY KEY,
	"orderNumber" integer NOT NULL,
	"sellerForeignId" char(32) NOT NULL,
	"clientForeignId" char(32) NOT NULL,
	"operationForeignId" char(32) NOT NULL,
	"branchForeignId" char(32) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "partner_items" (
	"id" char(32) PRIMARY KEY,
	"partnerForeignId" char(32) NOT NULL,
	"partnerTypeForeignId" char(32) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "partner_types" (
	"id" char(32) PRIMARY KEY,
	"name" varchar(80) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "partners" (
	"id" char(32) PRIMARY KEY,
	"name" varchar(150) NOT NULL,
	"companyName" varchar(150) NOT NULL,
	"document" varchar(14) NOT NULL,
	"email" varchar(255),
	"telephone" varchar(20),
	"cepCode" char(8) NOT NULL,
	"street" varchar(150) NOT NULL,
	"homeNumber" varchar(20) NOT NULL,
	"state" char(2) NOT NULL,
	"city" varchar(100) NOT NULL,
	"neighborhood" varchar(100) NOT NULL,
	"addressComplementInfo" varchar(255),
	"additionalAddressInfo" varchar(255),
	"isEnable" boolean NOT NULL
);
--> statement-breakpoint
CREATE TABLE "payment_items" (
	"id" char(32) PRIMARY KEY,
	"paymentForeignId" char(32) NOT NULL,
	"paymentDate" varchar(30) NOT NULL,
	"installmentPrice" real NOT NULL,
	"isPaid" varchar(20) NOT NULL,
	"paymentMethodForeignId" char(32) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "payment_methods" (
	"id" char(32) PRIMARY KEY,
	"method" varchar(80) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "payments" (
	"id" char(32) PRIMARY KEY,
	"instant" varchar(30) NOT NULL,
	"totalValue" real NOT NULL,
	"cashierSessionForeignId" char(32),
	"invoiceForeignId" char(32) NOT NULL,
	"bankAccountForeignId" char(32) NOT NULL,
	"branchForeignId" char(32) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "permission_methods" (
	"id" char(32) PRIMARY KEY,
	"method" varchar(80) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "permissions" (
	"userForeignId" char(32),
	"moduleForeignId" char(32),
	"permissionMethodForeignId" char(32),
	"isEnable" boolean NOT NULL,
	CONSTRAINT "permissions_pkey" PRIMARY KEY("userForeignId","moduleForeignId","permissionMethodForeignId")
);
--> statement-breakpoint
CREATE TABLE "product_types" (
	"id" char(32) PRIMARY KEY,
	"type" varchar(80) NOT NULL,
	"isSalable" boolean NOT NULL
);
--> statement-breakpoint
CREATE TABLE "products" (
	"id" char(32) PRIMARY KEY,
	"code" varchar(51) NOT NULL,
	"description" varchar(150) NOT NULL,
	"manufactorCode" varchar(80) NOT NULL,
	"brand" varchar(80),
	"observation" varchar(255),
	"ncm" char(8) NOT NULL,
	"isEnable" boolean NOT NULL,
	"manufactorForeignId" char(32) NOT NULL,
	"taxForeignId" char(32) NOT NULL,
	"productTypeForeignId" char(32) NOT NULL,
	"companyForeignId" char(32) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sellers" (
	"id" char(32) PRIMARY KEY,
	"name" varchar(150) NOT NULL,
	"document" varchar(14) NOT NULL,
	"email" varchar(255),
	"telephone" varchar(20),
	"isEnable" boolean NOT NULL
);
--> statement-breakpoint
CREATE TABLE "taxs" (
	"id" char(32) PRIMARY KEY,
	"aliquotaIcms" real NOT NULL,
	"aliquotaIpi" real NOT NULL,
	"productOrigin" char(1) NOT NULL,
	"taxConfiguration" char(2) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "transaction_methods" (
	"id" char(32) PRIMARY KEY,
	"name" varchar(80) NOT NULL,
	"isIncome" boolean NOT NULL,
	"isNegative" boolean NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" char(32) PRIMARY KEY,
	"username" varchar(80) NOT NULL,
	"document" varchar(14) NOT NULL,
	"email" varchar(255) NOT NULL,
	"telephone" varchar(20) NOT NULL,
	"password" varchar(255) NOT NULL
);
--> statement-breakpoint
ALTER TABLE "bank_accounts" ADD CONSTRAINT "bank_accounts_branchForeignId_branches_id_fkey" FOREIGN KEY ("branchForeignId") REFERENCES "branches"("id");--> statement-breakpoint
ALTER TABLE "branches" ADD CONSTRAINT "branches_companyForeignId_companies_id_fkey" FOREIGN KEY ("companyForeignId") REFERENCES "companies"("id");--> statement-breakpoint
ALTER TABLE "cashier_sessions" ADD CONSTRAINT "cashier_sessions_branchForeignId_branches_id_fkey" FOREIGN KEY ("branchForeignId") REFERENCES "branches"("id");--> statement-breakpoint
ALTER TABLE "cashier_sessions" ADD CONSTRAINT "cashier_sessions_userForeignId_users_id_fkey" FOREIGN KEY ("userForeignId") REFERENCES "users"("id");--> statement-breakpoint
ALTER TABLE "cashier_transactions" ADD CONSTRAINT "cashier_transactions_UAqiVxjkEQWK_fkey" FOREIGN KEY ("cashierSessionForeignId") REFERENCES "cashier_sessions"("id");--> statement-breakpoint
ALTER TABLE "cashier_transactions" ADD CONSTRAINT "cashier_transactions_b1huF1CZle2f_fkey" FOREIGN KEY ("transactionTypeForeignId") REFERENCES "transaction_methods"("id");--> statement-breakpoint
ALTER TABLE "deposits" ADD CONSTRAINT "deposits_branchForeignId_branches_id_fkey" FOREIGN KEY ("branchForeignId") REFERENCES "branches"("id");--> statement-breakpoint
ALTER TABLE "employments" ADD CONSTRAINT "employments_userForeignId_users_id_fkey" FOREIGN KEY ("userForeignId") REFERENCES "users"("id");--> statement-breakpoint
ALTER TABLE "employments" ADD CONSTRAINT "employments_companyForeignId_companies_id_fkey" FOREIGN KEY ("companyForeignId") REFERENCES "companies"("id");--> statement-breakpoint
ALTER TABLE "invoice_items" ADD CONSTRAINT "invoice_items_invoiceForeignId_invoices_id_fkey" FOREIGN KEY ("invoiceForeignId") REFERENCES "invoices"("id");--> statement-breakpoint
ALTER TABLE "invoice_items" ADD CONSTRAINT "invoice_items_depositForeignId_deposits_id_fkey" FOREIGN KEY ("depositForeignId") REFERENCES "deposits"("id");--> statement-breakpoint
ALTER TABLE "invoice_items" ADD CONSTRAINT "invoice_items_productForeignId_products_id_fkey" FOREIGN KEY ("productForeignId") REFERENCES "products"("id");--> statement-breakpoint
ALTER TABLE "invoice_partners" ADD CONSTRAINT "invoice_partners_inoviceForeignId_invoices_id_fkey" FOREIGN KEY ("inoviceForeignId") REFERENCES "invoices"("id");--> statement-breakpoint
ALTER TABLE "invoice_partners" ADD CONSTRAINT "invoice_partners_partnerForeignId_partners_id_fkey" FOREIGN KEY ("partnerForeignId") REFERENCES "partners"("id");--> statement-breakpoint
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_orderForeignId_orders_id_fkey" FOREIGN KEY ("orderForeignId") REFERENCES "orders"("id");--> statement-breakpoint
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_operationForeignId_operations_id_fkey" FOREIGN KEY ("operationForeignId") REFERENCES "operations"("id");--> statement-breakpoint
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_partnerForeignId_partners_id_fkey" FOREIGN KEY ("partnerForeignId") REFERENCES "partners"("id");--> statement-breakpoint
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_transporterForeignId_partners_id_fkey" FOREIGN KEY ("transporterForeignId") REFERENCES "partners"("id");--> statement-breakpoint
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_branchForeignId_branches_id_fkey" FOREIGN KEY ("branchForeignId") REFERENCES "branches"("id");--> statement-breakpoint
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_orderForeignId_orders_id_fkey" FOREIGN KEY ("orderForeignId") REFERENCES "orders"("id");--> statement-breakpoint
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_productForeignId_products_id_fkey" FOREIGN KEY ("productForeignId") REFERENCES "products"("id");--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_sellerForeignId_sellers_id_fkey" FOREIGN KEY ("sellerForeignId") REFERENCES "sellers"("id");--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_clientForeignId_partners_id_fkey" FOREIGN KEY ("clientForeignId") REFERENCES "partners"("id");--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_operationForeignId_operations_id_fkey" FOREIGN KEY ("operationForeignId") REFERENCES "operations"("id");--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_branchForeignId_branches_id_fkey" FOREIGN KEY ("branchForeignId") REFERENCES "branches"("id");--> statement-breakpoint
ALTER TABLE "partner_items" ADD CONSTRAINT "partner_items_partnerForeignId_partners_id_fkey" FOREIGN KEY ("partnerForeignId") REFERENCES "partners"("id");--> statement-breakpoint
ALTER TABLE "partner_items" ADD CONSTRAINT "partner_items_partnerTypeForeignId_partner_types_id_fkey" FOREIGN KEY ("partnerTypeForeignId") REFERENCES "partner_types"("id");--> statement-breakpoint
ALTER TABLE "payment_items" ADD CONSTRAINT "payment_items_paymentForeignId_payments_id_fkey" FOREIGN KEY ("paymentForeignId") REFERENCES "payments"("id");--> statement-breakpoint
ALTER TABLE "payment_items" ADD CONSTRAINT "payment_items_paymentMethodForeignId_payment_methods_id_fkey" FOREIGN KEY ("paymentMethodForeignId") REFERENCES "payment_methods"("id");--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_cashierSessionForeignId_cashier_sessions_id_fkey" FOREIGN KEY ("cashierSessionForeignId") REFERENCES "cashier_sessions"("id");--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_invoiceForeignId_invoices_id_fkey" FOREIGN KEY ("invoiceForeignId") REFERENCES "invoices"("id");--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_bankAccountForeignId_bank_accounts_id_fkey" FOREIGN KEY ("bankAccountForeignId") REFERENCES "bank_accounts"("id");--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_branchForeignId_branches_id_fkey" FOREIGN KEY ("branchForeignId") REFERENCES "branches"("id");--> statement-breakpoint
ALTER TABLE "permissions" ADD CONSTRAINT "permissions_userForeignId_users_id_fkey" FOREIGN KEY ("userForeignId") REFERENCES "users"("id");--> statement-breakpoint
ALTER TABLE "permissions" ADD CONSTRAINT "permissions_moduleForeignId_modules_id_fkey" FOREIGN KEY ("moduleForeignId") REFERENCES "modules"("id");--> statement-breakpoint
ALTER TABLE "permissions" ADD CONSTRAINT "permissions_YBiNdgpljSgp_fkey" FOREIGN KEY ("permissionMethodForeignId") REFERENCES "permission_methods"("id");--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_manufactorForeignId_partners_id_fkey" FOREIGN KEY ("manufactorForeignId") REFERENCES "partners"("id");--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_taxForeignId_taxs_id_fkey" FOREIGN KEY ("taxForeignId") REFERENCES "taxs"("id");--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_productTypeForeignId_product_types_id_fkey" FOREIGN KEY ("productTypeForeignId") REFERENCES "product_types"("id");--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_companyForeignId_companies_id_fkey" FOREIGN KEY ("companyForeignId") REFERENCES "companies"("id");