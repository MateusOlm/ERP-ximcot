ALTER TABLE branches ADD COLUMN IF NOT EXISTS document varchar(14);

-- The old company root contains the main branch CNPJ in existing data.
UPDATE branches b
SET document = regexp_replace(c.root, '[^0-9]', '', 'g')
FROM companies c
WHERE b."companyForeignId" = c.id
  AND b."branchOrder" IN ('1', '0001')
  AND b.document IS NULL
  AND length(regexp_replace(c.root, '[^0-9]', '', 'g')) = 14;

UPDATE companies
SET root = left(regexp_replace(root, '[^0-9]', '', 'g'), 8)
WHERE length(root) <> 8 OR root !~ '^[0-9]{8}$';

ALTER TABLE companies ALTER COLUMN root TYPE varchar(8);
