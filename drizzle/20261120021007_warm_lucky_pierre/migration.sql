ALTER TABLE "products" DROP CONSTRAINT "products_taxForeignId_taxs_id_fkey";--> statement-breakpoint
DROP TABLE "invoice_partners";--> statement-breakpoint
ALTER TABLE "taxs" ADD COLUMN "productForeignId" char(32);--> statement-breakpoint
UPDATE "taxs" AS tax
SET "productForeignId" = linked_product."productId"
FROM (
	SELECT "taxForeignId", MIN("id") AS "productId"
	FROM "products"
	GROUP BY "taxForeignId"
) AS linked_product
WHERE tax."id" = linked_product."taxForeignId";--> statement-breakpoint
INSERT INTO "taxs" (
	"id",
	"aliquotaIcms",
	"aliquotaIpi",
	"productOrigin",
	"taxConfiguration",
	"productForeignId"
)
SELECT
	md5(tax."id" || ':' || product."id"),
	tax."aliquotaIcms",
	tax."aliquotaIpi",
	tax."productOrigin",
	tax."taxConfiguration",
	product."id"
FROM "products" AS product
INNER JOIN "taxs" AS tax ON tax."id" = product."taxForeignId"
WHERE tax."productForeignId" IS DISTINCT FROM product."id";--> statement-breakpoint
DO $$
BEGIN
	IF EXISTS (SELECT 1 FROM "taxs" WHERE "productForeignId" IS NULL) THEN
		RAISE EXCEPTION 'Cannot migrate orphan tax rows without a related product';
	END IF;
END
$$;--> statement-breakpoint
ALTER TABLE "taxs" ALTER COLUMN "productForeignId" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "products" DROP COLUMN "taxForeignId";--> statement-breakpoint
ALTER TABLE "taxs" ADD CONSTRAINT "taxs_productForeignId_key" UNIQUE("productForeignId");--> statement-breakpoint
ALTER TABLE "taxs" ADD CONSTRAINT "taxs_productForeignId_products_id_fkey" FOREIGN KEY ("productForeignId") REFERENCES "products"("id");
