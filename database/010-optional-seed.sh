#!/bin/sh
set -eu

if [ "${RUN_DATABASE_SEED:-false}" != "true" ]; then
  echo "RUN_DATABASE_SEED is not true; skipping the optional ERP seed."
  exit 0
fi

echo "RUN_DATABASE_SEED=true; loading the optional ERP seed."
psql \
  --set ON_ERROR_STOP=1 \
  --username "$POSTGRES_USER" \
  --dbname "$POSTGRES_DB" \
  --file /opt/erp-ximcot/seed.sql
