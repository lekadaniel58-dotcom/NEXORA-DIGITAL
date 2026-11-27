# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: owners and managers of **Italian small and medium businesses** (professional services, retail
and e-commerce, manufacturing, real estate) who need a better website, want to stop doing repetitive
work by hand, or want to use AI sensibly, and are looking for one trustworthy person to do it.
They usually arrive from search or a referral, compare a few agencies, and decide whether to ask for
a proposal. International SMEs and startups are a secondary audience (the site is bilingual EN/IT).

## Product Purpose

The marketing and lead-generation site for LEKAVOX DIGITAL, a one-founder digital agency (Daniel Leka)
offering four services: web development, business automation, artificial intelligence, and digital
growth & SEO. Success is a qualified project request through the **contact form** (service, budget and
project description). WhatsApp and the quote calculator are supporting paths that lead to the same
conversation; the calculator pre-fills the contact form.

## Positioning

You work directly with the founder who designs and builds the project: no account managers, one point
of contact from first call to launch. Website, automation and AI are delivered as one connected system
rather than separate vendors. Custom-built, no generic templates. English and Italian.

## Operating Context

- Visitors evaluate on desktop at work and on phones; WhatsApp is a normal business channel in Italy.
- Every project starts with a discovery call, then a written proposal with scope, timeline and
  investment; delivery in milestones with regular previews.
- Free tools: quote calculator (`/quote-calculator`, prices in `src/config/pricing.ts`), SEO audit
  request (`/seo-audit`), website assistant (knowledge base from site content, optional Claude server mode).

## Capabilities and Constraints

- Next.js 16 static export on GitHub Pages (`NEXT_PUBLIC_BASE_PATH=/NEXORA-DIGITAL`); optional server
  routes (contact, assistant, SEO audit) only on a server host.
- Bilingual: English is the default locale (`/en`), Italian at `/it`; every content key must exist in both.
- Contact form: Resend email, optional Supabase storage and Turnstile; GDPR consent required.
- Undecided: definitive domain, public email and legal entity data (set by environment variables).

## Brand Commitments

- Name **LEKAVOX DIGITAL** (wordmark LEKAVOX + DIGITAL), payoff "We Build. We Automate. We Innovate."
- Founder-led voice: direct, plain, practical; "we" for the agency, Daniel named as the person you work with.
- Official logo artwork in `public/brand/` must not be altered (only its outer edge may fade into the page).
- The repository is named NEXORA-DIGITAL; the brand is LEKAVOX DIGITAL.

## Evidence on Hand

- Six navigable **concept** demos in `public/demos/` (corporate site, e-commerce, dashboard, landing page,
  automation system, AI chatbot), always labelled "Concept project" with fictional data.
- Founder portrait and original 3D illustrations in `public/images/`.
- Blog: 3 published articles (EN + IT) of a 15-article plan (`docs/CONTENT-STRATEGY.md`).
- **None yet:** real client projects, testimonials, client logos, metrics or case studies. Future work
  must not invent any of these.

## Product Principles

1. Honest proof over impressive claims: concepts are labelled as concepts; no invented numbers or clients.
2. Every page leads to one clear next step: the contact form, with WhatsApp as the quick alternative.
3. Speak to a busy SME owner: concrete problems and outcomes before technology names.
4. The site itself is the portfolio piece: fast, accessible and well made in both languages.

## Accessibility & Inclusion

WCAG 2.2 AA: contrast, keyboard access, visible focus, reduced motion respected, tap targets on mobile.
