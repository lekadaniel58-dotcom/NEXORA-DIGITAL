---
name: LEKAVOX DIGITAL
description: Founder-led digital agency site. Dark ink surfaces, glass 3D artwork, one electric accent.
colors:
  ink: "#07090f"
  ink-raised: "#0c1019"
  ink-high: "#121826"
  electric: "#386bff"
  violet: "#8757ff"
  action-start: "#3364f5"
  action-mid: "#6352f5"
  action-end: "#7b4cf2"
  periwinkle: "#b4c2ff"
  periwinkle-link: "#b9c8ff"
  periwinkle-soft: "#9db3ff"
  periwinkle-light: "#c4d0ff"
  prose: "#c9ccd6"
  placeholder: "#9599a8"
  steel: "#a5a9b5"
  white: "#ffffff"
  whatsapp: "#25d366"
  problem-rose: "#ffb3be"
  error: "#ff6b81"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 112"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
    fontVariation: "'wdth' 112"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  field: "14px"
  card-sm: "16px"
  card: "24px"
  feature: "32px"
  pill: "999px"
spacing:
  gutter-sm: "16px"
  gutter-md: "24px"
  gutter-lg: "32px"
  section: "96px"
  section-lg: "112px"
  container: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.action-mid}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "15px 26px"
    height: "48px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "15px 26px"
    height: "48px"
  button-whatsapp:
    backgroundColor: "{colors.whatsapp}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "15px 26px"
    height: "48px"
  card:
    backgroundColor: "{colors.ink-raised}"
    rounded: "{rounded.card}"
    padding: "28px"
  field:
    backgroundColor: "{colors.ink-raised}"
    textColor: "{colors.white}"
    rounded: "{rounded.field}"
    padding: "14px 16px"
  chip:
    backgroundColor: "{colors.ink-high}"
    textColor: "{colors.steel}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
---

# Design System: LEKAVOX DIGITAL

## Overview

**Creative North Star: "The Glass Engine"**

Technology made visible. The work itself carries the spectacle: the navigable concept demos (playable
live in the page), the glass 3D service illustrations, and Daniel, the person who builds them. The
interface around them stays dark, precise and quiet so the work and the founder read first. One electric blue-to-violet accent marks the next step
and almost nothing else.

Density is calm: one idea per section, generous section spacing, short paragraphs. Typography is a single
family, Archivo, used at two widths: expanded for headings, echoing the wide LEKAVOX wordmark, normal for
reading. Depth comes from tonal ink layers and soft neutral shadows, never from coloured glows.

**Key Characteristics:**
- Near-black ink surfaces in three tonal steps
- The founder's portrait in the first screen; real demo screens as the proof
- One accent gradient, reserved for primary actions and small badges
- Archivo expanded for headings, normal width for text
- Pill-shaped controls, generously rounded cards

## Colors

A night palette: ink neutrals, one electric accent, and a soft periwinkle for emphasis.

### Primary
- **Electric Action** (action gradient: action-start → action-mid → action-end): primary buttons and small
  text badges. Deep enough that white text stays above 4.9:1.
- **Electric Blue** (electric) and **Signal Violet** (violet): the brand hues. Used for icons, check marks,
  focus accents, thin rules and faint background tints, never behind body text.

### Secondary
- **Soft Periwinkle** (periwinkle): emphasised words in headings (the second hero line) and quiet accent text.
- **Link Periwinkle** (periwinkle-link): inline and card links on dark surfaces.

### Neutral
- **Ink** (ink): page background.
- **Raised Ink** (ink-raised): cards, fields, footer.
- **High Ink** (ink-high): chips and nested surfaces.
- **Steel** (steel): secondary text, leads and metadata.
- **White** (white): headings and primary text; borders use white at 8–16% opacity.

### Reading
- **Prose** (prose): blog and legal body text; **Placeholder** (placeholder): field placeholders (≥5.6:1).

### Functional
- **WhatsApp Green** (whatsapp): only the WhatsApp action, with dark ink text.
- **Problem Rose** (problem-rose) and **Error** (error): problem labels and form errors.

**The One Light Rule.** The action gradient appears on at most one or two elements per viewport. If
everything glows, nothing is the next step.

**The No Halo Rule.** Colour never glows. Brand hues appear as solid marks or faint flat tints (≤12% opacity),
not as zero-offset coloured shadows or blurred spotlights.

## Typography

**Display Font:** Archivo, expanded (wdth 112) (with ui-sans-serif, system-ui)
**Body Font:** Archivo, normal width (with ui-sans-serif, system-ui)

**Character:** One engineered grotesque in two widths. The expanded cut gives headings the wide,
architectural stance of the wordmark; the normal cut keeps paragraphs compact and readable.

### Hierarchy
- **Display** (600, 2.5rem → 4rem, 1.03): the home hero headline, three lines at desktop; also the
  final call to action (up to 4.5rem) and the founder quote (500, up to 3.1rem, 1.2).
- **Headline** (600, 1.9rem → 2.75rem, ~1.15): section and page titles.
- **Title** (600, 1.125–1.5rem, 1.3): card, service and FAQ titles.
- **Body** (400, 1.125rem leads / 1rem text, 1.65–1.8): leads in steel, paragraphs at 45–75ch.
- **Label** (600, 0.875rem): badges, problem/solution labels and footer group titles, in sentence case.

**The Heading Speaks Alone Rule.** No kicker labels, eyebrows or decorative 01/02 numbers above headings.
Numbers appear only when the order is real (process steps, contact next steps).

**The Sentence Case Rule.** Headings, buttons and labels are sentence or title case; no tracked all-caps.

## Layout

A 1280px container (max-w-7xl) with 16/24/32px gutters at mobile/tablet/desktop. Sections are separated by
96–112px of vertical space and, where content changes character, a single 1px white/7% rule. Grids are
two to three columns on desktop, one column under 640px; the home hero pairs text left with the glass logo
right from 1024px and stacks the logo above the text on phones. Reading text holds 45–75ch.

## Elevation & Depth

Tonal layering first: ink → raised ink → high ink, with 1px white/8–12% borders. Shadows are neutral and
offset, used for lift on interactive elements only.

### Shadow Vocabulary
- **Button lift** (`box-shadow: 0 6px 18px -10px rgb(0 0 0 / 0.7), inset 0 1px 0 rgb(255 255 255 / 0.18)`): primary and WhatsApp buttons at rest.
- **Button hover** (`box-shadow: 0 10px 24px -12px rgb(0 0 0 / 0.8)`): primary button hover, with brightness 1.08.
- **Media drop** (`box-shadow: 0 30px 60px -30px rgb(0 0 0 / 0.8)`): hero media panels and blog covers.

**The Flat Rest Rule.** Cards are flat at rest; hover brings a soft periwinkle border light, not a shadow.

## Shapes

Soft, generous geometry: pill controls (999px), 14px fields, 16–24px cards and 32px feature panels.
Media keeps the same radius as its card. Corner brackets frame the founder portrait on the About page only.

## Components

### Buttons
- **Shape:** fully pill-shaped (999px), 48px minimum height.
- **Primary:** the Electric Action gradient with white 600-weight text and an arrow that slides 4px on hover.
- **Hover / Focus:** brightness 1.08 and a deeper neutral shadow; focus shows a 2px periwinkle outline offset 3px.
- **Ghost:** transparent with a white/16% border; hover tints violet at 10%.
- **WhatsApp:** solid WhatsApp green with ink text, used only for WhatsApp.

### Chips
- **Style:** pill with steel or white/80% text and a white/10–15% border; industry list, service offerings
  (max 2 per card), tool badges ("New", "Free"). The action gradient is reserved for actions.

### Cards / Containers
- **Corner Style:** 24px (rounded-3xl).
- **Background:** white at 2% over ink, or the glass gradient (white 7% → 2%) with a light backdrop blur.
- **Shadow Strategy:** flat at rest (see Elevation).
- **Border:** 1px white/9%; hover shifts to violet/60%.
- **Internal Padding:** 20–28px.

### Inputs / Fields
- **Style:** white/4% fill, 1px white/12% border, 14px radius, 16px text; placeholders in #9599a8.
- **Focus:** electric border plus a 4px electric/18% ring.
- **Error:** error-coloured border with an inline message.

### Navigation
- **Style:** fixed 72px header, transparent over the hero and ink-glass once scrolled; links in white/80% at
  0.875rem, services in a dropdown; language switch and WhatsApp/primary actions on the right; full-screen
  menu on mobile.

### Featured Demo (signature)
One large browser-chrome frame (three dots and the demo's name) holding a looping screen recording of the
selected concept demo, with its kind, the "Concept project" label, title and tagline beside it. "Try it
here" swaps the recording for the real demo in an iframe (loaded only on request, focus moves into it,
"Back to the preview" returns); "I want one like this" pre-fills the contact form; "Open in a new tab"
is a quiet link. Below, a strip of six poster thumbnails selects the demo (aria-pressed), crossfading in.

### Founder Presence (signature)
Daniel's portrait leads the home hero (4:5, 32px radius, caption card with name, role and "You talk to me,
not to an account manager"); on phones a compact avatar line sits above the headline. The same square
avatar signs the contact page, the founder quote and the form's success state.

### Mobile Thumb CTA
On phones only, "Start your project" appears pinned in the thumb zone after the hero's button scrolls away
and hides at the final call to action, leaving room for the assistant launcher.

## Do's and Don'ts

### Do:
- **Do** let the founder and the real demos be the only spectacle on a page.
- **Do** keep primary actions on the Electric Action gradient with white text (≥4.5:1).
- **Do** label concept work as "Concept project" every time it appears.
- **Do** keep headings in Archivo expanded and body text in Archivo normal width.

### Don't:
- **Don't** use gradient-filled text; emphasis is weight, size or Soft Periwinkle.
- **Don't** add coloured glows, blurred colour halos, grain or grid textures.
- **Don't** put kicker labels or decorative numbers above headings.
- **Don't** use tracked all-caps for headings, buttons or labels.
- **Don't** alter the official LEKAVOX logo artwork; only its outer edge may fade into the page.


## Premium Layer

Home page motion, hand-written without animation libraries (`src/components/premium/`):

- **Aurora:** the hero background is a small WebGL fragment shader (domain-warped noise in electric blue
  and violet over ink, film grain), half resolution, paused off screen; it leans towards the pointer.
  This is the one deliberate exception to the No Halo Rule, kept away from the text side of the hero.
  No WebGL → CSS gradient; reduced motion → one still frame.
- **Living headline:** each letter of the h1 rises from a mask on load; with a mouse, letters near the
  pointer widen and gain weight through Archivo's `wdth` and `wght` axes. Screen readers get one sentence.
- **Preloader:** wordmark and a 00→100 counter, about 1.3 s, once per session, skippable; decided before
  first paint so it never flashes.
- **Selected work rail:** on wide screens the section pins and vertical scroll moves the projects sideways,
  with a counter and progress line; frames wipe open with clip-path and the centre card comes into focus.
  Phones and reduced motion get a swipeable row with snap.
- **Cursor:** a trailing ring that becomes a dot over controls and an "Open" disc over projects; the system
  cursor stays visible. Mouse only.

`body` uses `overflow-x: clip` (not `hidden`) so `position: sticky` keeps working.
