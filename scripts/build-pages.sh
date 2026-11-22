#!/usr/bin/env bash
# Static preview build for GitHub Pages (no server: no API, no proxy).
# Output: ./out  — used by .github/workflows/pages.yml
# WARNING: removes server-only files from the working tree. In CI that is a throwaway checkout;
# locally, restore them afterwards with:  git checkout -- src
set -euo pipefail
REPO_NAME="${REPO_NAME:-NEXORA-DIGITAL}"
OWNER="${OWNER:-lekadaniel58-dotcom}"
export GITHUB_PAGES=true
export NEXT_PUBLIC_BASE_PATH="/${REPO_NAME}"
export NEXT_PUBLIC_SITE_URL="https://${OWNER}.github.io/${REPO_NAME}"
export NEXT_PUBLIC_NOINDEX=true          # preview must not compete with the real domain on Google
export NEXT_PUBLIC_STATIC_PREVIEW=true   # contact form sends via WhatsApp

rm -rf src/proxy.ts src/app/api "src/app/[locale]/[...rest]"
npx next build
node scripts/pages-postbuild.mjs "${NEXT_PUBLIC_BASE_PATH}"
