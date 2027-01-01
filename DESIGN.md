---
name: DANTON DIGITAL
description: Founder-led digital agency site. Full-screen stages of colour, giant type, one red glass marble.
colors:
  raven: "#060200"
  raven-raised: "#15100e"
  powder: "#b1def1"
  paper: "#f4f3f1"
  cobalt: "#1741ff"
  yellow: "#ffc400"
  peach: "#f7b9a1"
  concrete: "#cfd2d1"
  green: "#0e3b2c"
  orange: "#ff5c35"
  poppy: "#df0a21"
  poppy-hover: "#b80719"
  steel: "#524c48"
  steel-on-dark: "#a9c3d0"
  white: "#ffffff"
  error: "#a10416"
  error-on-dark: "#ff8b97"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 118"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 118"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
    fontVariation: "'wdth' 118"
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
    backgroundColor: "{colors.poppy}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "15px 26px"
    height: "48px"
  button-solid:
    backgroundColor: "{colors.raven}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "15px 26px"
    height: "48px"
  field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.raven}"
    rounded: "{rounded.field}"
    padding: "14px 16px"
---

# Design System: DANTON DIGITAL

## Overview

**Creative North Star: "Every project has a character of its own"**

The site changes colour the way the work does. Each page and each home section is one flat colour from edge to edge,
with type as large as the screen allows. The red glass marble, the full stop of the wordmark, opens the main
pages and mirrors the work that belongs there.

## Colors

The page is white with raven type. On top of it stand the **stages** (`src/config/stages.ts`): cobalt for websites, yellow for
automation, peach for AI, concrete for architects, green for growth, plus black, red, powder and orange.
A service keeps its colour everywhere: home panel, page opening, examples, links to it.

**Surfaces.** In `globals.css` the token `ink` is the surface and `white` the text on it. `.stage` with `onStage(...)`,
`.panel-dark` and `.panel-red` redefine the pair, so the same utilities read correctly on every surface.
On a stage the primary button takes the text colour; on white it is poppy. New pairs need 4.5:1.

**The Flat Rule.** No glows, gradients, tints of a stage or cards on cards: change stage instead.
**The Red Rule.** Full red belongs to contact: the business path, the contact page, the closing section.

## Typography

**Display Font:** Archivo, expanded (wdth 118, weight 800, the cut of the 3D wordmark) (with ui-sans-serif, system-ui)
**Body Font:** Archivo, normal width (with ui-sans-serif, system-ui)

**Character:** One engineered grotesque in two widths. The expanded cut gives headings the wide,
architectural stance of the wordmark; the normal cut keeps paragraphs compact and readable.

### Hierarchy
- **Display** (800, 1.9rem → 5.4rem, 1.0): the home hero headline, two wide lines at desktop; also the
  final call to action (up to 4.5rem) and the founder quote (500, up to 3.1rem, 1.2).
- **Headline** (`.big`, 800, 2.5rem → 7rem, 0.96): section titles; page titles (`.page-h1`) are as large.
- **Title** (600, 1.125–1.5rem, 1.3): card, service and FAQ titles.
- **Body** (400, 1.125rem leads / 1rem text, 1.65–1.8): leads in steel, paragraphs at 45–75ch.
- **Label** (600, 0.875rem): badges, problem/solution labels and footer group titles, in sentence case.

**The Heading Speaks Alone Rule.** No kicker labels, eyebrows or decorative 01/02 numbers above headings.
Numbers appear only when the order is real (process steps, contact next steps).

**The Sentence Case Rule.** Headings, buttons and labels are sentence or title case; no tracked all-caps.

## Layout

A 1600px container with 16/24/40px gutters at mobile/tablet/desktop. Sections are separated by
96–112px of vertical space and, where content changes character, a change of surface. Grids are
two to three columns on desktop, one column under 640px. Lists are full-width rows under a 2px line (`.row`) that
fill with the page's colour under the pointer. Openings put type on top and the marble in the bottom right corner. Reading text holds 45–75ch.

## Elevation & Depth

Depth lives in the rendered photographs, where light and shadow are physical. The interface is flat:
white → #f4f3f1 → #ebe9e6, and stages of full colour; no button shadows.

## Shapes

Soft, generous geometry: pill controls (999px), 14px fields, 16–24px cards and 32px feature panels.
Media keeps the same radius as its card.

## Components

### Buttons
- **Shape:** fully pill-shaped (999px), 48px minimum height.
- **Primary:** solid poppy with white 600-weight text and an arrow that slides 4px on hover.
- **Hover / Focus:** a darker red; focus shows a 3px outline in the text colour, offset 3px.
- **Ghost:** transparent with a 2px border in the text colour; hover fills it.
- **WhatsApp:** solid raven on white, solid powder on black, solid white on red; used only for WhatsApp.

### Chips
- **Style:** pill with a thin border in the text colour; industry list, service offerings
  (max 2 per card), tool badges ("New", "Free").

### Cards / Containers
- **Corner Style:** 24px (rounded-3xl).
- **Background:** #f4f3f1 on white, 9% of the text colour on a stage; only for forms and tools.
- **Shadow Strategy:** flat at rest (see Elevation).
- **Border:** 1px raven/14%.
- **Internal Padding:** 20–28px.

### Inputs / Fields
- **Style:** light fill, 1px raven/55% border, 14px radius, 16px text; placeholders in steel.
- **Focus:** raven border plus a 3px poppy ring.
- **Error:** error-coloured border with an inline message.

### Navigation
- **Style:** fixed 72px header in the colours of the page's opening, white once scrolled; it slides away while reading down and returns on any move up; links in raven/80% at
  0.875rem, services in a dropdown; language switch and WhatsApp/primary actions on the right; full-screen
  menu on mobile.

### Featured Demo (signature)
The demos section fills the page width and takes on the colours of the selected demo (`stage` in `portfolio.ts`):
one large recording, and the six names in display type to choose from (aria-pressed). Kind, the "Concept project"
label and one line of text sit under the recording. "Try it here" swaps the recording for the real demo in an iframe
(loaded only on request, focus moves into it); "I want one like this" leads to the contact form.
Each demo has its own typeface, palette and one idea that moves: Aurora's house in front of the name, Vela's silk,
Pulse's single number, Orbit's 3D speaker, FlowDesk's belt, Atlas's face. Two demos never share a look.

### Studio Presence (signature)
The square "d." monogram signs the contact page, the studio quote and the
form's success state. Partners' names and photos will be added later.

### Mobile Thumb CTA
On the home page, phones have a fixed bar with chat, WhatsApp and "Let's talk". It replaces the assistant launcher there.

## Do's and Don'ts

### Do:
- **Do** let the founder and the real demos be the only spectacle on a page.
- **Do** keep primary actions solid poppy with white text (≥4.5:1).
- **Do** label concept work as "Concept project" every time it appears.
- **Do** keep headings in Archivo expanded and body text in Archivo normal width.

### Don't:
- **Don't** use gradient-filled text; emphasis is weight, size or poppy at heading size.
- **Don't** add coloured glows, blurred colour halos, grain or grid textures.
- **Don't** put kicker labels or decorative numbers above headings.
- **Don't** use tracked all-caps for headings, buttons or labels.
- **Don't** draw the wordmark without its round red full stop.


## Premium Layer

Home page motion, hand-written without animation libraries (`src/components/premium/`):

- **Service stack** (`ServiceStack.tsx`, `.stack`): one full screen and one colour per service; the next slides over the one before while
  its illustration composes itself (`--p`).
- **Chat** (`.chat`): the client's problem on the left, our answer on the right.
- **Staircase** (`.steps`): the process as steps the marble hops up with the scroll; a numbered list on phones.
- **Phones**: long sets of cards use `.swipe` (one row) or `.swipe .swipe-2` (two rows), filters use `.chips`; both scroll sideways below 640px.
- **Scroll-driven values** never get a CSS transition: it chases the scroll and stutters. Ease in JS.
- **Living headline:** each letter of the h1 rises from a mask on load; with a mouse, letters near the
  pointer widen and gain weight through Archivo's `wdth` and `wght` axes. Screen readers get one sentence.
- **Opening** (`Opening.tsx`, `HeroMarble.tsx`): one glass marble as big as the screen allows, ray traced in a single fragment shader
  (no 3D library). On the home page it mirrors four projects in one round of about 14 seconds and the screen takes each one's colours; choosing a name
  stops it. Inner pages (`PageHero.tsx`) mirror one picture. It draws only while something moves. Without WebGL 2
  `images/home/marble.webp` takes its place.
- **Published work** (`CaseStudy.tsx`): one site per screen. On large screens it holds still while the real page scrolls inside
  its computer and phone frames (`tour` pictures: long captures of the live site). Concepts stay in the demos section, further down.
- **The marble carries on:** it climbs the process steps, grows until it is the red closing section (`.fx-marble`) and lands as the full stop
  of the footer wordmark (`.wordmark`).
- **Cursor:** a trailing ring that becomes a dot over controls and an "Open" disc over projects; the system
  cursor stays visible. Mouse only.

`body` uses `overflow-x: clip` (not `hidden`) so `position: sticky` keeps working.
