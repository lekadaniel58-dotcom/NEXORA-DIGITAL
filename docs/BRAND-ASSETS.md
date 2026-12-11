# Brand assets — DANTON DIGITAL

The logo is the wordmark **danton.** (lower case, Archivo bold at the site's display width) with the full stop in electric blue `#386BFF`, and **DIGITAL** spaced out underneath in steel grey `#A5A9B5`.

On the pages the logo is **live text**, drawn by `src/components/ui/Logo.tsx`:

| Component | Where |
|---|---|
| `Logo` | header: "danton." + "digital" on one line |
| `BrandLogo` | footer and About: stacked wordmark |
| `LogoMark` | small square "d." monogram: assistant panel, hero, contact, form confirmation |

Image files, for places that need a picture (`public/brand/`, `public/og/`, `src/app/`):

| File | Use |
|---|---|
| `public/brand/danton-logo-1200.jpg` (1200×630) | Organization schema `logo` |
| `public/brand/danton-logo-sm.png` (640×220, transparent) | static fallback pages (root redirect, 404) |
| `public/brand/danton-icon-192.png`, `danton-icon-512.png` | web app manifest icons |
| `src/app/icon1.png` (32), `icon2.png` (192), `apple-icon.png` (180) | favicon and home-screen icons |
| `public/og/danton-en.jpg`, `public/og/danton-it.jpg` (1200×630) | social preview image per language: wordmark + payoff |
