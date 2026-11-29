ALTER TABLE "employments" DROP CONSTRAINT "employments_companyForeignId_companies_id_fkey";--> statement-breakpoint
ALTER TABLE "employments" RENAME COLUMN "companyForeignId" TO "branchForeignId";--> statement-breakpoint
DO $$
BEGIN
	IF EXISTS (
		SELECT 1
		FROM "employments" AS employment
		WHERE NOT EXISTS (
			SELECT 1
			FROM "branches" AS branch
			WHERE branch."companyForeignId" = employment."branchForeignId"
		)
	) THEN
		RAISE EXCEPTION 'Cannot migrate employment rows for companies without a branch';
	END IF;
END
$$;--> statement-breakpoint
WITH "firstBranchByCompany" AS (
	SELECT DISTINCT ON ("companyForeignId")
		"companyForeignId",
		"id"
	FROM "branches"
	ORDER BY "companyForeignId", "branchOrder", "id"
)
UPDATE "employments" AS employment
SET "branchForeignId" = branch."id"
FROM "firstBranchByCompany" AS branch
WHERE employment."branchForeignId" = branch."companyForeignId";--> statement-breakpoint
ALTER TABLE "employments" ADD CONSTRAINT "employments_branchForeignId_branches_id_fkey" FOREIGN KEY ("branchForeignId") REFERENCES "branches"("id");
