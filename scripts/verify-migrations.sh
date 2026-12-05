#!/usr/bin/env bash
# Validate supabase/migrations on a throwaway local Postgres (no Docker / Supabase CLI needed).
# Usage: PGHOST=/tmp PGPORT=5499 PGUSER=postgres scripts/verify-migrations.sh
set -euo pipefail
DB="gaia_verify_$$"
P="psql -v ON_ERROR_STOP=1 -q"
$P -c "create database $DB"
trap '$P -c "drop database if exists $DB" >/dev/null' EXIT
$P -d "$DB" -f scripts/supabase-test-stubs.sql
for f in supabase/migrations/*.sql supabase/seed.sql; do echo "== $f"; $P -d "$DB" -f "$f"; done
$P -d "$DB" -f scripts/supabase-rls-test.sql
echo "Migrations + RLS checks passed."
