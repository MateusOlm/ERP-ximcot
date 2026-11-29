FROM alpine:3.22 AS migration-builder

WORKDIR /source

COPY drizzle ./drizzle

RUN set -eu; \
    mkdir -p /init; \
    schema_file=/init/001-schema.sql; \
    : > "$schema_file"; \
    migration_count=0; \
    for migration in $(find drizzle -mindepth 2 -maxdepth 2 -name migration.sql | sort); do \
      migration_count=$((migration_count + 1)); \
      printf '\n-- Migration: %s\nBEGIN;\n' "$migration" >> "$schema_file"; \
      cat "$migration" >> "$schema_file"; \
      printf '\nCOMMIT;\n' >> "$schema_file"; \
    done; \
    test "$migration_count" -gt 0

FROM postgres:17-alpine

COPY --from=migration-builder /init/001-schema.sql /docker-entrypoint-initdb.d/001-schema.sql
COPY scripts/migrate-company-branch-document.sql /docker-entrypoint-initdb.d/002-company-branch-document.sql
COPY scripts/migrate-nullable-fields.sql /docker-entrypoint-initdb.d/003-nullable-fields.sql
COPY scripts/seed.sql /opt/erp-ximcot/seed.sql
COPY --chmod=755 database/010-optional-seed.sh /docker-entrypoint-initdb.d/010-optional-seed.sh

EXPOSE 5432
