CREATE TEMP TABLE "_id_length_foreign_keys" ON COMMIT DROP AS
SELECT
	namespace.nspname AS "tableSchema",
	table_class.relname AS "tableName",
	constraint_row.conname AS "constraintName",
	pg_get_constraintdef(constraint_row.oid, true) AS "constraintDefinition"
FROM pg_constraint AS constraint_row
INNER JOIN pg_class AS table_class ON table_class.oid = constraint_row.conrelid
INNER JOIN pg_namespace AS namespace ON namespace.oid = table_class.relnamespace
WHERE constraint_row.contype = 'f'
	AND namespace.nspname = current_schema();--> statement-breakpoint
DO $$
DECLARE
	foreign_key record;
BEGIN
	FOR foreign_key IN SELECT * FROM "_id_length_foreign_keys"
	LOOP
		EXECUTE format(
			'ALTER TABLE %I.%I DROP CONSTRAINT %I',
			foreign_key."tableSchema",
			foreign_key."tableName",
			foreign_key."constraintName"
		);
	END LOOP;
END
$$;--> statement-breakpoint
ALTER TABLE "bank_accounts" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "bank_accounts" ALTER COLUMN "branchForeignId" SET DATA TYPE char(36) USING "branchForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "branches" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "branches" ALTER COLUMN "companyForeignId" SET DATA TYPE char(36) USING "companyForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "cashier_sessions" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "cashier_sessions" ALTER COLUMN "branchForeignId" SET DATA TYPE char(36) USING "branchForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "cashier_sessions" ALTER COLUMN "userForeignId" SET DATA TYPE char(36) USING "userForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "cashier_transactions" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "cashier_transactions" ALTER COLUMN "cashierSessionForeignId" SET DATA TYPE char(36) USING "cashierSessionForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "cashier_transactions" ALTER COLUMN "transactionTypeForeignId" SET DATA TYPE char(36) USING "transactionTypeForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "companies" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "deposits" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "deposits" ALTER COLUMN "branchForeignId" SET DATA TYPE char(36) USING "branchForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "employments" ALTER COLUMN "userForeignId" SET DATA TYPE char(36) USING "userForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "employments" ALTER COLUMN "branchForeignId" SET DATA TYPE char(36) USING "branchForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "invoice_items" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "invoice_items" ALTER COLUMN "invoiceForeignId" SET DATA TYPE char(36) USING "invoiceForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "invoice_items" ALTER COLUMN "depositForeignId" SET DATA TYPE char(36) USING "depositForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "invoice_items" ALTER COLUMN "productForeignId" SET DATA TYPE char(36) USING "productForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "invoices" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "invoices" ALTER COLUMN "orderForeignId" SET DATA TYPE char(36) USING "orderForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "invoices" ALTER COLUMN "operationForeignId" SET DATA TYPE char(36) USING "operationForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "invoices" ALTER COLUMN "partnerForeignId" SET DATA TYPE char(36) USING "partnerForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "invoices" ALTER COLUMN "transporterForeignId" SET DATA TYPE char(36) USING "transporterForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "invoices" ALTER COLUMN "branchForeignId" SET DATA TYPE char(36) USING "branchForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "modules" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "operations" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "order_items" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "order_items" ALTER COLUMN "orderForeignId" SET DATA TYPE char(36) USING "orderForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "order_items" ALTER COLUMN "productForeignId" SET DATA TYPE char(36) USING "productForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "orders" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "orders" ALTER COLUMN "sellerForeignId" SET DATA TYPE char(36) USING "sellerForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "orders" ALTER COLUMN "clientForeignId" SET DATA TYPE char(36) USING "clientForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "orders" ALTER COLUMN "operationForeignId" SET DATA TYPE char(36) USING "operationForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "orders" ALTER COLUMN "branchForeignId" SET DATA TYPE char(36) USING "branchForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "partner_items" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "partner_items" ALTER COLUMN "partnerForeignId" SET DATA TYPE char(36) USING "partnerForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "partner_items" ALTER COLUMN "partnerTypeForeignId" SET DATA TYPE char(36) USING "partnerTypeForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "partner_types" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "partners" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "payment_items" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "payment_items" ALTER COLUMN "paymentForeignId" SET DATA TYPE char(36) USING "paymentForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "payment_items" ALTER COLUMN "paymentMethodForeignId" SET DATA TYPE char(36) USING "paymentMethodForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "payment_methods" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "payments" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "payments" ALTER COLUMN "cashierSessionForeignId" SET DATA TYPE char(36) USING "cashierSessionForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "payments" ALTER COLUMN "invoiceForeignId" SET DATA TYPE char(36) USING "invoiceForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "payments" ALTER COLUMN "bankAccountForeignId" SET DATA TYPE char(36) USING "bankAccountForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "payments" ALTER COLUMN "branchForeignId" SET DATA TYPE char(36) USING "branchForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "permission_methods" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "permissions" ALTER COLUMN "userForeignId" SET DATA TYPE char(36) USING "userForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "permissions" ALTER COLUMN "moduleForeignId" SET DATA TYPE char(36) USING "moduleForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "permissions" ALTER COLUMN "permissionMethodForeignId" SET DATA TYPE char(36) USING "permissionMethodForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "product_types" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "products" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "products" ALTER COLUMN "manufactorForeignId" SET DATA TYPE char(36) USING "manufactorForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "products" ALTER COLUMN "productTypeForeignId" SET DATA TYPE char(36) USING "productTypeForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "products" ALTER COLUMN "companyForeignId" SET DATA TYPE char(36) USING "companyForeignId"::char(36);--> statement-breakpoint
ALTER TABLE "sellers" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "taxs" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "transaction_methods" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "id" SET DATA TYPE char(36) USING "id"::char(36);--> statement-breakpoint
ALTER TABLE "taxs" ALTER COLUMN "productForeignId" SET DATA TYPE char(36) USING "productForeignId"::char(36);--> statement-breakpoint
DO $$
DECLARE
	foreign_key record;
BEGIN
	FOR foreign_key IN SELECT * FROM "_id_length_foreign_keys"
	LOOP
		EXECUTE format(
			'ALTER TABLE %I.%I ADD CONSTRAINT %I %s',
			foreign_key."tableSchema",
			foreign_key."tableName",
			foreign_key."constraintName",
			foreign_key."constraintDefinition"
		);
	END LOOP;
END
$$;--> statement-breakpoint
DROP TABLE "_id_length_foreign_keys";
