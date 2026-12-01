ALTER TABLE "orders" ADD COLUMN "depositForeignId" char(36);--> statement-breakpoint
UPDATE "orders" AS "order"
SET "depositForeignId" = (
  SELECT "deposit"."id"
  FROM "deposits" AS "deposit"
  WHERE "deposit"."branchForeignId" = "order"."branchForeignId"
  ORDER BY "deposit"."id"
  LIMIT 1
);--> statement-breakpoint
ALTER TABLE "orders" ALTER COLUMN "depositForeignId" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_depositForeignId_deposits_id_fkey" FOREIGN KEY ("depositForeignId") REFERENCES "deposits"("id");--> statement-breakpoint
ALTER TABLE "invoices" ALTER COLUMN "freight_type" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "invoices" ALTER COLUMN "transporterForeignId" DROP NOT NULL;
