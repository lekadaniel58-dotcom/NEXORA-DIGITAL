#!/usr/bin/env bash
# Static build for GitHub Pages (no server: no API route, no proxy).
# Output: ./out — used by .github/workflows/pages.yml
#
# Configuration comes from environment variables (in CI: GitHub repository *variables*):
#   CUSTOM_DOMAIN           e.g. www.lekavox.com  → served at the domain root, CNAME file written
#   FORM_PROVIDER/FORM_KEY  web3forms|formspree + public key → real form delivery
#   GA_ID, GTM_ID, GOOGLE_SITE_VERIFICATION, CONTACT_EMAIL (optional)
#   LEGAL_ENTITY, LEGAL_ADDRESS, VAT_NUMBER  business data shown in footer and legal pages
#   ASSISTANT_ENDPOINT      optional LLM endpoint for the assistant (e.g. https://<vercel-app>/api/assistant)
#   INDEXABLE=true          allow search engines (default: true only with CUSTOM_DOMAIN)
#
# Server-only files (proxy, API routes, catch-all 404) are moved aside during the build
# and restored automatically afterwards, so the script is safe to run locally.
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
# Business data required on Italian business websites (ragione sociale, sede, P.IVA).
export NEXT_PUBLIC_LEGAL_ENTITY="${LEGAL_ENTITY:-${NEXT_PUBLIC_LEGAL_ENTITY:-}}"
export NEXT_PUBLIC_LEGAL_ADDRESS="${LEGAL_ADDRESS:-${NEXT_PUBLIC_LEGAL_ADDRESS:-}}"
export NEXT_PUBLIC_VAT_NUMBER="${VAT_NUMBER:-${NEXT_PUBLIC_VAT_NUMBER:-}}"
export NEXT_PUBLIC_ASSISTANT_ENDPOINT="${ASSISTANT_ENDPOINT:-}"

echo "Base path: '${NEXT_PUBLIC_BASE_PATH}' · Site URL: ${NEXT_PUBLIC_SITE_URL} · noindex: ${NEXT_PUBLIC_NOINDEX} · form: ${NEXT_PUBLIC_FORM_PROVIDER:-not configured}"

# Move server-only files aside and ALWAYS put them back (even if the build fails).
STASH="$(mktemp -d)"
restore() { for f in proxy.ts app/api "app/[locale]/[...rest]"; do [[ -e "$STASH/$f" ]] && { mkdir -p "src/$(dirname "$f")"; rm -rf "src/$f"; mv "$STASH/$f" "src/$f"; }; done; rm -rf "$STASH"; }
trap restore EXIT
for f in proxy.ts app/api "app/[locale]/[...rest]"; do
  if [[ -e "src/$f" ]]; then mkdir -p "$STASH/$(dirname "$f")"; mv "src/$f" "$STASH/$f"; fi
done
npx next build
node scripts/pages-postbuild.mjs "${NEXT_PUBLIC_BASE_PATH}"
if [[ -n "${CUSTOM_DOMAIN:-}" ]]; then echo "${CUSTOM_DOMAIN}" > out/CNAME; fi
