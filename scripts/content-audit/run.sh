#!/usr/bin/env bash
# Phase 0 content audit: extract all learning content, run deterministic checks, build per-language slices.
set -euo pipefail
cd "$(dirname "$0")/../.."
FILES=$(find src/data -type f \( -name "*.js" -o -name "*.ts" -o -name "*.json" \) ! -name "*.test.*" ! -path "*/resolver/*" | sort)
npx vite-node scripts/content-audit/extract.mjs $FILES 2>/dev/null | tail -1
node scripts/content-audit/checks.mjs
node scripts/content-audit/slices.mjs
