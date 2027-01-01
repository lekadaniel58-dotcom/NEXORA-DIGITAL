---
name: DANTON DIGITAL
description: Founder-led digital agency site. Powder blue pages, raven black type, one poppy red marble.
colors:
  raven: "#060200"
  raven-raised: "#15100e"
  powder: "#b1def1"
  powder-raised: "#cbe9f6"
  powder-high: "#e0f2fa"
  poppy: "#df0a21"
  poppy-hover: "#b80719"
  steel: "#2b4250"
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
    textColor: "{colors.powder}"
    rounded: "{rounded.pill}"
    padding: "15px 26px"
    height: "48px"
  field:
    backgroundColor: "{colors.powder-raised}"
    textColor: "{colors.raven}"
    rounded: "{rounded.field}"
    padding: "14px 16px"
---

# Design System: DANTON DIGITAL

## Overview

**Creative North Star: "The Marble Run"**

The full stop of the "danton." wordmark is a red marble. Halfway down the home page it rolls off its shelf and
through one station per service: a web page, a conveyor belt, a neural network, a building, and a bowl
where many marbles have collected. Everything else on the site stays flat, black on powder blue, so the
marble and the work are what people see.

## Colors

Three colours, taken from the swatches the brand chose: raven black, powder blue, poppy red. White is
only the material of the 3D objects, raised surfaces and text on black or red.

- **Powder** is the page, **Raven** the type. `steel` (a dark blue grey) is secondary text.
- **Poppy** means "act here" or "this is the marble": primary buttons, the full stop, check marks, large
  accent words. Never small text on powder (3.5:1) or on black (4.2:1).

**Surfaces.** In `globals.css` the token `ink` is the page surface and `white` the text on it. The classes
`.panel-dark` (raven) and `.panel-red` (poppy) redefine the pair, so the same utilities read correctly on
every surface. Use a panel class instead of hard-coding colours.

**The One Marble Rule.** Red marks at most two things per viewport. The final call to action is the only
section allowed to be red.

**The No Halo Rule.** No glows, gradients or blurred colour.

## Typography

**Display Font:** Archivo, expanded (wdth 118, weight 800, the cut of the 3D wordmark) (with ui-sans-serif, system-ui)
**Body Font:** Archivo, normal width (with ui-sans-serif, system-ui)

**Character:** One engineered grotesque in two widths. The expanded cut gives headings the wide,
architectural stance of the wordmark; the normal cut keeps paragraphs compact and readable.

### Hierarchy
- **Display** (800, 1.9rem → 5.4rem, 1.0): the home hero headline, two wide lines at desktop; also the
  final call to action (up to 4.5rem) and the founder quote (500, up to 3.1rem, 1.2).
- **Headline** (800, 1.9rem → 2.75rem, ~1.15): section and page titles.
- **Title** (600, 1.125–1.5rem, 1.3): card, service and FAQ titles.
- **Body** (400, 1.125rem leads / 1rem text, 1.65–1.8): leads in steel, paragraphs at 45–75ch.
- **Label** (600, 0.875rem): badges, problem/solution labels and footer group titles, in sentence case.

**The Heading Speaks Alone Rule.** No kicker labels, eyebrows or decorative 01/02 numbers above headings.
Numbers appear only when the order is real (process steps, contact next steps).

**The Sentence Case Rule.** Headings, buttons and labels are sentence or title case; no tracked all-caps.

## Layout

A 1280px container (max-w-7xl) with 16/24/32px gutters at mobile/tablet/desktop. Sections are separated by
96–112px of vertical space and, where content changes character, a change of surface. Grids are
two to three columns on desktop, one column under 640px; page heroes pair text on the left with
a photograph of one marble-run station on the right; on phones the picture follows the text. Reading text holds 45–75ch.

## Elevation & Depth

Depth lives in the rendered photographs, where light and shadow are physical. The interface is flat:
powder → powder-raised → powder-high, with 1px raven/14% borders and no button shadows.

## Shapes

Soft, generous geometry: pill controls (999px), 14px fields, 16–24px cards and 32px feature panels.
Media keeps the same radius as its card.

## Components

### Buttons
- **Shape:** fully pill-shaped (999px), 48px minimum height.
- **Primary:** solid poppy with white 600-weight text and an arrow that slides 4px on hover.
- **Hover / Focus:** a darker red; focus shows a 3px outline in the text colour, offset 3px.
- **Ghost:** transparent with a 2px border in the text colour; hover fills it.
- **WhatsApp:** solid raven on powder, solid powder on black, solid white on red; used only for WhatsApp.

### Chips
- **Style:** pill with a thin border in the text colour; industry list, service offerings
  (max 2 per card), tool badges ("New", "Free").

### Cards / Containers
- **Corner Style:** 24px (rounded-3xl).
- **Background:** white at 42% over powder, white at 7% over raven.
- **Shadow Strategy:** flat at rest (see Elevation).
- **Border:** 1px raven/14%.
- **Internal Padding:** 20–28px.

### Inputs / Fields
- **Style:** light fill, 1px raven/55% border, 14px radius, 16px text; placeholders in steel.
- **Focus:** raven border plus a 3px poppy ring.
- **Error:** error-coloured border with an inline message.

### Navigation
- **Style:** fixed 72px header, transparent over the hero and powder once scrolled; links in raven/80% at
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

- **Marble run** (`MarbleRun.tsx`): rendered in Blender Cycles as plates without the marble plus dense
  pictures of the marble alone (`public/run/{d,m}`), composed with WebGL on a sticky canvas. The marble's shadow is
  computed per pixel from distance and sunlight maps, so it follows whatever it falls on. Each picture is
  moved to the exact camera position and cross-faded with the next, so motion is continuous. Plates load
  coarse to fine; reduced motion jumps from station to station; without JavaScript or WebGL 2 the first
  picture stays. The scene and render scripts are in `scripts/marble-run/`.
- **Marble run on phones**: the picture fades into the wall colour, and one caption at a time stands at the bottom.
- **Phones**: long sets of cards use `.swipe` (one row) or `.swipe .swipe-2` (two rows), filters use `.chips`; both scroll sideways below 640px.
- **Scroll-driven values** never get a CSS transition: it chases the scroll and stutters. Ease in JS.
- **Living headline:** each letter of the h1 rises from a mask on load; with a mouse, letters near the
  pointer widen and gain weight through Archivo's `wdth` and `wght` axes. Screen readers get one sentence.
- **Opening** (`HeroMarble.tsx`): black, with one glass marble as big as the screen allows, ray traced in a single
  fragment shader (no 3D library). It falls in, mirrors the published site, turns its light to the pointer and rolls off
  with the scroll. It draws only while something moves. Without WebGL 2 `images/home/marble.webp` takes its place.
  The header stays black until the opening has scrolled past.
- **Published work** (`CaseStudy.tsx`): one site per screen. On large screens it holds still while the real page scrolls inside
  its computer and phone frames (`tour` pictures: long captures of the live site). Concepts stay in the demos section, further down.
- **The marble carries on:** below the run it rolls along the process line and fills each stop (`.steps`), grows until it is the
  red closing section (`.fx-marble`), and lands as the full stop of the footer wordmark (`.wordmark`). One marble, one story:
  no other section gets a moving red ball.
- **Cursor:** a trailing ring that becomes a dot over controls and an "Open" disc over projects; the system
  cursor stays visible. Mouse only.

`body` uses `overflow-x: clip` (not `hidden`) so `position: sticky` keeps working.
