#!/usr/bin/env bash
# Static build for GitHub Pages (no server: no API route, no proxy).
# Output: ./out — used by .github/workflows/pages.yml
#
# Configuration comes from environment variables (in CI: GitHub repository *variables*):
#   CUSTOM_DOMAIN           e.g. www.lekavox.com  → served at the domain root, CNAME file written
#   FORM_PROVIDER/FORM_KEY  web3forms|formspree + public key → real form delivery
#   GA_ID, GTM_ID, GOOGLE_SITE_VERIFICATION, CONTACT_EMAIL (optional)
#   INDEXABLE=true          allow search engines (default: true only with CUSTOM_DOMAIN)
#
# WARNING: removes server-only files from the working tree. In CI that is a throwaway checkout;
# locally, restore them afterwards with:
#   git checkout HEAD -- src/proxy.ts src/app/api "src/app/[locale]/[...rest]"
set -euo pipefail
REPO_NAME="${REPO_NAME:-NEXORA-DIGITAL}"
OWNER="${OWNER:-lekadaniel58-dotcom}"
export GITHUB_PAGES=true
export NEXT_PUBLIC_STATIC_PREVIEW=true
export NEXT_PUBLIC_TRAILING_SLASH=true

if [[ -n "${CUSTOM_DOMAIN:-}" ]]; then
  export NEXT_PUBLIC_BASE_PATH=""
  export NEXT_PUBLIC_SITE_URL="https://${CUSTOM_DOMAIN}"
  INDEXABLE="${INDEXABLE:-true}"
else
  export NEXT_PUBLIC_BASE_PATH="/${REPO_NAME}"
  export NEXT_PUBLIC_SITE_URL="https://${OWNER,,}.github.io/${REPO_NAME}"
  INDEXABLE="${INDEXABLE:-false}"
fi
[[ "${INDEXABLE}" == "true" ]] && export NEXT_PUBLIC_NOINDEX=false || export NEXT_PUBLIC_NOINDEX=true

export NEXT_PUBLIC_FORM_PROVIDER="${FORM_PROVIDER:-}"
export NEXT_PUBLIC_FORM_KEY="${FORM_KEY:-}"
export NEXT_PUBLIC_GA_ID="${GA_ID:-}"
export NEXT_PUBLIC_GTM_ID="${GTM_ID:-}"
export GOOGLE_SITE_VERIFICATION="${GOOGLE_SITE_VERIFICATION:-}"
export NEXT_PUBLIC_CONTACT_EMAIL="${CONTACT_EMAIL:-}"

echo "Base path: '${NEXT_PUBLIC_BASE_PATH}' · Site URL: ${NEXT_PUBLIC_SITE_URL} · noindex: ${NEXT_PUBLIC_NOINDEX} · form: ${NEXT_PUBLIC_FORM_PROVIDER:-not configured}"

rm -rf src/proxy.ts src/app/api "src/app/[locale]/[...rest]"
npx next build
node scripts/pages-postbuild.mjs "${NEXT_PUBLIC_BASE_PATH}"
if [[ -n "${CUSTOM_DOMAIN:-}" ]]; then echo "${CUSTOM_DOMAIN}" > out/CNAME; fi
