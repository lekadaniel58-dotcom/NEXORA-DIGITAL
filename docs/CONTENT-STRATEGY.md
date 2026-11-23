# LEKAVOX DIGITAL — SEO Content Strategy

Goal: build topical authority in the four service areas (web development, business automation,
AI, digital growth/SEO) with **original, in-depth articles** that answer real buyer questions and
lead readers to the matching service page and to the contact form.

**Rules**
- One article = one primary search intent. No near-duplicate articles, no city/country doorway pages.
- English first (`/en/blog/...`), then a **human-reviewed** Italian adaptation (`/it/blog/...`)
  with Italian keywords. Same slug in both languages (hreflang pairs them automatically).
- Every article links to ≥1 service page, ≥1 related article and the contact page.
- No invented statistics, clients or case studies. Cite primary sources when using data.
- Refresh each article at least once a year (update the `updated` date).

**How to publish**: create `src/content/blog/<name>.ts` following an existing article (set `cover`,
`coverAlt` and optional `{ type: "img" }` blocks), add it to `src/content/blog/index.ts`. Generate cover
images with `scripts/image-studio/` + `scripts/optimize-images.mjs` (see README). Sitemap, hreflang, JSON-LD (BlogPosting + Breadcrumb), OG and
internal "keep reading" links are generated automatically.

**Categories**: Web Development · Business Automation · Artificial Intelligence · Digital Transformation · SEO · E-commerce · Technology

---

## Editorial calendar — 15 articles

Status: ✅ published (EN + IT) · ⬜ to write

### 1. ✅ How to Plan a Professional Website Project
- **Slug**: `how-to-plan-a-professional-website-project` · **Category**: Web Development
- **Primary keyword**: professional website development
- **Secondary**: website planning, website project checklist, custom website design, website redesign
- **Intent**: informational → commercial (buyer preparing a project)
- **SEO title**: How to Plan a Professional Website Project (Step-by-Step Guide)
- **Meta description**: A practical guide to planning a professional website: goals, audience, structure, content, technology, SEO and launch, without costly mistakes.
- **H1**: How to Plan a Professional Website Project: A Step-by-Step Guide
- **H2**: Define business goals · Understand who the website is for · Plan the structure and user journeys · Prepare content early · Choose the right technology · Build SEO in from day one · Design for conversion and trust · Test thoroughly and plan the launch · Conclusion
- **Internal links**: /web-development, /digital-growth-seo, /contact
- **Cover image**: ✅ `/images/blog/plan-website` — 3D glass interface panels over a blueprint grid (+ inline: `/images/web-development/responsive`)

### 2. ✅ Business Process Automation: What to Automate First
- **Slug**: `business-process-automation-what-to-automate-first` · **Category**: Business Automation
- **Primary keyword**: business process automation
- **Secondary**: business automation solutions, workflow automation, CRM automation, automate repetitive tasks
- **Intent**: informational / commercial investigation
- **SEO title**: Business Process Automation: What to Automate First (Guide)
- **Meta description**: How to identify the business processes worth automating first, prioritise them and implement automation safely with the tools you already use.
- **H2**: What BPA really means · Signs a process is a good candidate · Impact vs effort · Five automations that deliver value quickly · Implementing automation the right way · Where AI fits in · Conclusion
- **Internal links**: /business-automation, /artificial-intelligence, /contact
- **Cover image**: ✅ `/images/blog/automation-guide` — 3D application blocks connected to a hub (+ inline: `/images/automation/workflow`)

### 3. ✅ AI Chatbots for Business: How to Implement One That Actually Helps
- **Slug**: `ai-chatbot-for-business-implementation-guide` · **Category**: Artificial Intelligence
- **Primary keyword**: AI chatbot for business
- **Secondary**: AI chatbot development, RAG chatbot, AI customer support, chatbot GDPR
- **Intent**: commercial investigation
- **SEO title**: AI Chatbot for Business: Implementation Guide That Works
- **Meta description**: How to plan, build and launch an AI chatbot for your business: use cases, knowledge base, RAG, guardrails, human hand-off, GDPR and how to measure results.
- **H2**: Start with a specific use case · Ground the chatbot in your knowledge · Guardrails and tone · Human hand-off · Integrations · Privacy and GDPR · Test and measure · Common mistakes · Conclusion
- **Internal links**: /artificial-intelligence, /business-automation, /contact
- **Cover image**: ✅ `/images/blog/ai-chatbot` — 3D glass chat bubbles and AI sphere (+ inline: `/images/artificial-intelligence/chatbot`)

### 4. ⬜ Custom Website vs Template: Which Is Right for Your Business?
- **Category**: Web Development · **Primary**: custom website design
- **Secondary**: website templates vs custom, bespoke website, website builder limitations
- **Intent**: commercial investigation
- **SEO title**: Custom Website vs Template: How to Choose for Your Business
- **Meta description**: Templates are fast, custom websites scale. Compare cost drivers, performance, SEO, flexibility and ownership to choose the right option for your company.
- **H1**: Custom Website or Template? An Honest Comparison
- **H2**: What a template gives you · What custom design adds · Performance and Core Web Vitals · SEO implications · Total cost of ownership · When a template is enough · When to go custom · Decision checklist
- **Internal links**: /web-development, article #1, /portfolio, /contact
- **Cover image**: 3D split composition: template grid on one side, bespoke glass panels on the other (studio scene `web` variant)

### 5. ⬜ What Influences the Cost of a Professional Website
- **Category**: Web Development · **Primary**: website development services cost
- **Secondary**: website price factors, how much does a website cost, website quote
- **Intent**: commercial (high buyer intent)
- **SEO title**: What Influences the Cost of a Professional Website?
- **Meta description**: Pages, features, integrations, content and languages: understand the factors that drive website development costs and how to brief a supplier for an accurate quote.
- **H2**: Why prices vary so much · Scope and number of templates · Custom features and integrations · Content and copywriting · Multilingual sites · E-commerce specifics · Maintenance and hosting · How to prepare a brief for an accurate quote
- **Internal links**: /web-development, /contact (quote form), article #1
- **Cover image**: 3D stacked glass blocks of different sizes (cost components) with a glowing total bar
- ⚠️ Do not publish invented price tables; explain factors and ranges only if they reflect LEKAVOX's real pricing.

### 6. ⬜ E-commerce Development: Shopify vs WooCommerce vs Headless
- **Category**: E-commerce · **Primary**: e-commerce development
- **Secondary**: Shopify vs WooCommerce, headless commerce, e-commerce platform comparison
- **Intent**: commercial investigation
- **SEO title**: Shopify vs WooCommerce vs Headless: Choosing an E-commerce Platform
- **Meta description**: Compare Shopify, WooCommerce and headless e-commerce on costs, flexibility, performance, SEO and scalability to choose the right platform for your store.
- **H2**: Key requirements to define first · Shopify · WooCommerce · Headless commerce · Performance & SEO comparison · Integrations (ERP, logistics, payments) · Which to choose by business type
- **Internal links**: /web-development, /portfolio (Vela concept), /digital-growth-seo
- **Cover image**: Composite mockup of the Vela e-commerce demo on laptop + phone (`/images/portfolio/vela-cover`) or a new 3D shopping-bag scene

### 7. ⬜ Core Web Vitals Explained: How to Improve LCP, INP and CLS
- **Category**: SEO · **Primary**: core web vitals optimization
- **Secondary**: improve LCP, INP optimization, reduce CLS, page speed SEO
- **Intent**: informational (technical)
- **SEO title**: Core Web Vitals Explained: Improve LCP, INP and CLS
- **Meta description**: What LCP, INP and CLS measure, how to diagnose problems with real data and the most effective fixes to make your website faster.
- **H2**: What Core Web Vitals are · Field vs lab data · LCP: causes and fixes · INP: causes and fixes · CLS: causes and fixes · Tools · Monitoring after fixes
- **Internal links**: /digital-growth-seo, /web-development, article #8
- **Cover image**: Screenshot of the Pulse demo performance tab (`/images/seo/performance`) framed in a browser

### 8. ⬜ Technical SEO Checklist for New Websites
- **Category**: SEO · **Primary**: technical SEO checklist
- **Secondary**: SEO services, website launch SEO, XML sitemap, canonical tags, structured data
- **Intent**: informational
- **SEO title**: Technical SEO Checklist for New Websites (Launch Ready)
- **Meta description**: A complete technical SEO checklist for launching a new website: indexing, sitemaps, canonicals, hreflang, structured data, redirects, speed and Search Console.
- **H2**: Crawlability and indexing · URL structure · Canonicals and duplicates · XML sitemap & robots.txt · Structured data · International SEO (hreflang) · Redirects when migrating · Performance · Search Console setup
- **Internal links**: /digital-growth-seo, article #1, article #9
- **Cover image**: 3D checklist panel with glowing check marks over a grid (studio scene `blogPlan` variant)

### 9. ⬜ International SEO: How to Structure a Multilingual Website
- **Category**: SEO · **Primary**: multilingual website SEO
- **Secondary**: hreflang, international SEO strategy, subfolders vs subdomains, translated content
- **Intent**: informational
- **SEO title**: International SEO: How to Structure a Multilingual Website
- **Meta description**: Subfolders, hreflang, translated metadata and localised keywords: how to structure a multilingual website that ranks in every market without duplicate content.
- **H2**: ccTLD vs subdomain vs subfolder · hreflang done right · Translation vs localisation · Keyword research per market · Avoiding duplicate and doorway pages · Measuring results per country
- **Internal links**: /digital-growth-seo, /web-development, article #8
- **Cover image**: 3D globe with language nodes and arcs (studio scene `contact` variant)

### 10. ⬜ CRM Automation: Never Lose a Lead Again
- **Category**: Business Automation · **Primary**: CRM automation
- **Secondary**: lead management automation, sales pipeline automation, HubSpot automation, follow-up automation
- **Intent**: commercial investigation
- **SEO title**: CRM Automation: How to Capture and Follow Up Every Lead
- **Meta description**: Automate lead capture, assignment and follow-ups in your CRM so no enquiry is forgotten. Practical workflows, tools and mistakes to avoid.
- **H2**: Where leads get lost · Automatic capture from website & WhatsApp · Routing and assignment · Follow-up sequences · Pipeline hygiene · Reporting · Privacy considerations
- **Internal links**: /business-automation, article #2, /contact
- **Cover image**: Screenshot of the Pulse CRM pipeline (`/images/automation/crm`)

### 11. ⬜ Automating Quotes and Proposals: A Practical Guide
- **Category**: Business Automation · **Primary**: quote automation
- **Secondary**: automated proposals, quote generation software, sales process automation
- **Intent**: commercial investigation
- **SEO title**: Quote Automation: Send Accurate Proposals in Minutes
- **Meta description**: How to automate quotes and proposals from form data, price lists and business rules, with approval steps and follow-ups, using the tools you already have.
- **H2**: Why manual quoting slows sales · Data you need · Pricing rules · Document generation · Approval and sending · Follow-ups · Measuring impact
- **Internal links**: /business-automation, /portfolio (FlowDesk concept), article #10
- **Cover image**: Screenshot of the FlowDesk workflow (`/images/automation/workflow`) or 3D document + gear scene

### 12. ⬜ RAG Explained: Making AI Answer from Your Company Data
- **Category**: Artificial Intelligence · **Primary**: retrieval augmented generation for business
- **Secondary**: RAG chatbot, AI knowledge base, LLM integration, enterprise AI search
- **Intent**: informational
- **SEO title**: RAG Explained: How AI Answers from Your Company Knowledge
- **Meta description**: Retrieval-augmented generation lets AI answer using your verified documents. How it works, when to use it, data preparation and quality evaluation.
- **H2**: The problem with generic models · How RAG works · Preparing your knowledge base · Choosing models and vector stores · Evaluating answers · Security and permissions · Typical use cases
- **Internal links**: /artificial-intelligence, article #3, /portfolio (Atlas concept)
- **Cover image**: 3D neural sphere connected to document cards (studio scene `ai` + `api` variant)

### 13. ⬜ AI and GDPR: Using AI in Your Business Responsibly
- **Category**: Artificial Intelligence · **Primary**: AI GDPR compliance
- **Secondary**: EU AI Act business, AI data privacy, responsible AI
- **Intent**: informational
- **SEO title**: AI and GDPR: A Practical Guide for Businesses
- **Meta description**: Data minimisation, processors, transparency and retention: practical steps to use AI tools and chatbots in your company in line with GDPR and the EU AI Act.
- **H2**: Why AI raises privacy questions · Legal bases · Choosing providers & DPAs · Transparency towards users · Data minimisation · EU AI Act overview · Checklist
- **Internal links**: /artificial-intelligence, article #3, /privacy-policy
- **Cover image**: 3D shield made of glass facets around an AI core (new studio scene)
- ⚠️ Have this article reviewed by a legal professional before publishing.

### 14. ⬜ Digital Transformation for SMEs: Where to Start
- **Category**: Digital Transformation · **Primary**: digital transformation services
- **Secondary**: digital transformation SMEs, digitalisation strategy, business digitalization roadmap
- **Intent**: informational → commercial
- **SEO title**: Digital Transformation for SMEs: A Practical Roadmap
- **Meta description**: Digital transformation without the buzzwords: assess your processes, prioritise quick wins and build a roadmap across website, automation and AI.
- **H2**: What digital transformation really means · Assessing your current state · Quick wins · Website as the hub · Automation layer · Where AI adds value · Building the roadmap · Measuring progress
- **Internal links**: all four service pages, /about, /contact
- **Cover image**: 3D ascending process platforms (studio scene `process` variant)

### 15. ⬜ Website Conversion Rate Optimisation: 12 Practical Improvements
- **Category**: SEO / Digital Growth · **Primary**: conversion rate optimization website
- **Secondary**: increase website leads, landing page optimization, CTA best practices, form optimization
- **Intent**: informational / commercial
- **SEO title**: Website Conversion Optimisation: 12 Practical Improvements
- **Meta description**: Turn more visitors into enquiries: 12 practical conversion improvements for headlines, calls to action, forms, trust signals, speed and mobile UX.
- **H2**: Measure before you change · Clear value proposition · Calls to action · Forms · Trust signals (without fake reviews) · Speed · Mobile UX · Testing changes
- **Internal links**: /digital-growth-seo, /web-development, article #7
- **Cover image**: Screenshot of the Orbit landing page demo (`/images/web-development/landing-desktop`) with highlighted CTA

---

## Keyword → page map (avoid cannibalisation)

| Keyword cluster | Target page |
|---|---|
| web development agency, professional website development, custom website design, website development services, e-commerce development | /web-development |
| business process automation, business automation solutions, CRM automation, API integration | /business-automation |
| AI automation agency, artificial intelligence solutions, AI chatbot development, LLM integration | /artificial-intelligence |
| SEO services, technical SEO, conversion optimisation, Core Web Vitals | /digital-growth-seo |
| digital transformation services, custom software solutions | Home + article #14 |
