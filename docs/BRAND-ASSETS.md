# LEKAVOX DIGITAL — Brand assets

All brand files live in `public/brand/`. Paths are configured once in `src/config/brand.ts` (`brand.logo`, `brand.intro`).

## Originals (untouched)

| File | Format | Notes |
|---|---|---|
| `original/lekavox-logo.jpg` | JPEG 2000×1116, 214 KB | official static logo (dark background) |
| `original/lekavox-logo-animation.mp4` | H.264 1920×1080, 24 fps, 190 frames, 7.92 s, AAC stereo, 6.4 MB | official logo animation |

## Web versions (generated from the originals, no change to the artwork)

| File | Use |
|---|---|
| `lekavox-logo.avif/.webp` (1600 px) + `-sm` (800 px) | full logo: footer, About, hero end frame, no-JS / reduced-motion fallback |
| `lekavox-logo-1200.jpg` | Organization schema `logo` |
| `public/og/lekavox-en.jpg`, `public/og/lekavox-it.jpg` (1200×630, ~50 KB) | social preview image (Open Graph / Twitter) per language: official logo + payoff |
| `lekavox-symbol.avif/.webp` (+ `-sm`) | LV symbol only (area of the official logo, not redrawn) |
| `lekavox-mark-64/128.avif/.webp` | LV symbol for header/navigation (1x / 2x) |
| `lekavox-icon-192.png`, `lekavox-icon-512.png` | web app manifest icons (symbol on the logo's own background colour) |
| `src/app/icon1.png` (32), `src/app/icon2.png` (192), `src/app/apple-icon.png` (180) | favicon / Apple touch icon |
| `lekavox-intro-720.webm` (1.4 MB) / `.mp4` (1.3 MB) | animation, 1280×720, muted — phones, tablets, standard screens |
| `lekavox-intro-1080.webm` (2.8 MB) / `.mp4` (2.8 MB) | animation, 1920×1080, muted — large / high-density screens |
| `lekavox-intro-poster.avif/.webp` (+ `-sm`) | first frame of the animation (shown until playback starts) |

Video: VP9 WebM is used where supported, H.264 MP4 otherwise; audio removed (autoplay requires muted video),
`faststart` enabled, all 190 frames kept (7.92 s).

## Behaviour of the hero animation (`src/components/brand/BrandIntro.tsx`)

1. The page loads with the poster frame; the video starts **after** the page `load` event (it never delays the hero text).
2. Plays once, muted, inline, no controls, no loop (7.92 s), then cross-fades to the official static logo.
3. Plays once per browser session: navigating back to the homepage or reloading shows the static logo (no reload of the video, no overlapping animations).
4. `prefers-reduced-motion: reduce`, Save-Data or blocked autoplay → static logo only, video never downloaded.
5. Without JavaScript → static logo.

The logo artwork has its own dark background: on the site it is merged with `mix-blend-mode: lighten` and a soft CSS
edge mask (`.soft-edges`), so the file itself is never modified. A version for light backgrounds is not needed (the
site is dark-only); if one is required, a transparent PNG/SVG of the logo from the designer is the correct source.
