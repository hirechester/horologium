---
name: Horologium marketing site
description: The existing midnight-blue and gold website for the native Mac calendar and world clocks.
colors:
  bg: "#091422"
  bg-deep: "#070f1c"
  surface: "#101f31"
  text: "#f5f5f5"
  muted: "#acb8c8"
  gold: "#e8c58b"
  gold-light: "#f7deb0"
  line: "rgba(182, 198, 219, 0.17)"
typography:
  display:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "clamp(3.5rem, 7.5vw, 6rem)"
    fontWeight: 650
    lineHeight: 1.025
    letterSpacing: "-0.06em"
  headline:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "clamp(2.125rem, 4.2vw, 3.375rem)"
    fontWeight: 650
    lineHeight: 1.12
    letterSpacing: "-0.045em"
  body:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  eyebrow:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "0.875rem"
    fontWeight: 550
    lineHeight: 1.5
    letterSpacing: "0.045em"
rounded:
  button: "9px"
  screenshot-surface: "15px"
  demo: "16px"
  dialog: "17px"
components:
  button-gold:
    textColor: "#142030"
    rounded: "{rounded.button}"
    padding: "12px 22px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "#eeeef1"
    rounded: "{rounded.button}"
    padding: "12px 22px"
---

# Design System: Horologium marketing site

## Overview

“Midnight blue, a fine gold line, and room to breathe.” This existing description
from `website/src/styles.css` is the visual direction. Preserve the current site:
a dark navy canvas, warm gold accents, large system-font headings, generous space,
and real Mac app screenshots. This document covers the marketing website only;
it does not prescribe the native SwiftUI app's appearance.

The implementation is static HTML and shared CSS, with small JavaScript modules.
There is no framework component library. Reusable classes and complete HTML
patterns are the system's current API. Its reference implementation is
`website/src/index.html`; its live catalog is `/design-system.html` (source:
`website/src/design-system.html`). The catalog loads the same `styles.css` and
`main.mjs` as the homepage. Its extra stylesheet arranges documentation and makes
the decorative appearance halo ignore pointer input in the reference only.

**Key characteristics:**

- Dark website, even when a screenshot previews the app's light appearance.
- Gold for calls to action, small labels, fine rules, and interaction emphasis.
- Open feature layouts with imagery; surfaces serve specific content or controls.
- Existing sundial identity, consistent SVG icons, authentic app screenshots.
- Native HTML interactions and useful content without JavaScript.

The YAML above records existing values, not new CSS variables or a new scale.
`styles.css` remains the executable source. If documentation and code disagree,
identify the mismatch; do not silently restyle the site to match documentation.

## Colors

### Primary

`gold` is the warm accent for eyebrows, icons, fine sundial geometry, focus rings,
and the time slider. `gold-light` supplies brighter interaction emphasis. The
primary button has its own existing gold gradient; reuse its class rather than
approximating it with a flat accent background.

### Neutral

`bg` is the page canvas, `text` the default foreground, `muted` the recurring
secondary text color, and `line` the shared divider/border. `bg-deep` and `surface`
are declared in the existing root palette but currently have no `var()` consumers;
they are not permission to introduce new surface variants.

The stylesheet also contains contextual colors and alpha gradients. These are
part of their owning patterns, not a general-purpose expanded palette. Use the
whole existing pattern before adding a color or inventing a new semantic role.

## Typography

All roles use the system stack recorded above. There are no downloaded fonts or
separate display/monospace brand fonts. Clock numerals use tabular figures.

The frontmatter records desktop display, headline, body, and eyebrow styles.
The smaller feature headings, FAQ headings, captions, and button text have
context-specific styles: reuse the classes in their original structure rather
than applying arbitrary sizes. Existing headings use tight tracking; preserve it
even if a generic design tool recommends a different value.

- At widths up to 760px, the display uses `clamp(2.75rem, 8.4vw, 4rem)`.
- At widths up to 420px, it uses `clamp(2.45rem, 10.2vw, 3rem)`, line height
  `1.06`, and tracking `-0.055em`.
- Section headlines scale with their existing `clamp()` definitions. Avoid new
  typography utilities or a second type scale for a new page.
- Eyebrows are an established part of this site. Keep the existing treatment;
  they are optional when composing a page, not a requirement above every heading.

## Layout

The shared `.wrap` container is `min(1120px, calc(100% - 64px))`, centered. At
760px and below it has 20px side gutters; at 420px and below, 18px. Put the
container inside a full-width section when that pattern owns a background.

The current responsive boundaries are a 1440px minimum-width adjustment and
maximum-width adjustments at 1000px, 760px, and 420px. Preserve them. Test 320px,
390px, 768px, and desktop widths as the website README specifies.

Existing page recipes:

| Need | Reuse | Existing behavior |
| --- | --- | --- |
| Page introduction | `.hero.wrap`, `.hero-copy`, `.hero-description` | Centered display and supporting copy |
| Section introduction | `.section-heading`, optional `.eyebrow`, `h2`, paragraph | Centered heading and bounded supporting copy |
| Primary/secondary actions | `.platform-actions` and `.button` variants | Wraps, then stacks at 420px |
| Brief feature overview | `.intro-features.wrap` with `article` children | Three open columns; icon/text rows on mobile |
| Copy plus screenshot | `.personal-section.wrap`, `.personal-copy`, `.location-figure.screenshot-surface` | Two columns, then stacked |
| Appearance preview | `.appearance-section` > `.wrap.appearance-layout` | Paired screenshot/copy; copy comes first on mobile |
| Two supporting features | `.essentials-section.wrap` with `.essential` articles | Two open columns, then stacked |
| Questions and answers | `.faq-section.wrap`, `.faq-heading`, `.faq-list` | Split heading/list, then stacked |
| Closing action | `.closing-section.wrap` with `.platform-actions` | Centered logo, headline, copy, actions |
| Site shell | `.site-header` / `.header-inner.wrap` and `.site-footer.wrap` | Sticky header, native mobile menu, responsive footer |

There is no universal spacing scale yet. Observed examples include 14px action
gaps, 85px desktop split-layout gaps (45px at 1000px), and 90–110px desktop section
padding. These belong to their recipes. Reuse those recipes before adding a new
spacing value; do not normalize the current site into a newly invented grid.

## Elevation & Depth

The site uses tonal gradients, fine borders, and soft shadows together. These
are existing treatments to preserve, not an invitation to decorate every section.

| Pattern | Existing shadow |
| --- | --- |
| Gold button | `0 1px 0 #fff5 inset, 0 5px 20px #0002` |
| Hero app image | `filter: drop-shadow(0 24px 28px #0006)` |
| Interactive time demo | `0 16px 45px #0002` |
| Screenshot surface | `0 20px 45px #0002` |
| Location screenshot | `0 12px 22px #0004` |
| iOS dialog | `0 25px 100px #0008` |

The sticky header has its existing translucent background and 18px backdrop blur.
The sundial lines, screenshot halos, and closing star are contextual homepage
motifs. They are not mandatory decorations on new pages. Do not add ornamental
geometry just to fill space.

## Shapes

Buttons, demo panels, screenshot surfaces, and the dialog use their individual
radii recorded in the frontmatter. Small controls and images have other
contextual radii in CSS; there is no single global corner radius. Keep the
existing fine borders, native screenshot proportions, and circular sundial logo.

## Components

### Buttons and links

Use `.button.button-gold` for the main action and `.button.button-outline` for
the supporting action. Both have a 50px minimum height, falling to 48px on the
smallest breakpoint. Their complete gradients, borders, shadows, text colors,
and hover states live in CSS. Hover lifts by 2px with 0.15s transitions; reduced
motion removes the lift and transitions.

Navigation uses links; an in-page operation uses a button. Keep `.button-status`
for the existing iOS availability label. There are no established destructive,
loading, or form-submit button variants. Do not invent them unless required by
the requested work. Preserve the global 3px gold focus ring and 5px offset.

### Navigation and footer

Reuse the header brand and desktop links; mobile navigation uses native
`details`/`summary`. `main.mjs` closes it after a link is selected. Carry the
skip link and navigation labels to new pages. Point section links at the correct
page/anchor instead of copying broken homepage fragment links.

### Feature content and screenshots

Reuse the open feature grids and split sections listed above. Do not substitute
a generic collection of cards. `.screenshot-surface` is specifically the frame
for screenshot content; `.city-card` is a row/column inside the time demo, not
a universal card component.

Use the existing build-exported screenshots: `/assets/app-dark.png`,
`app-light.png`, `app-time-travel.png`, `app-location.png`, and `app-accent.png`.
The build maps them from `docs/previews/`. Preserve aspect ratios, meaningful
alt text, and dimensions. Do not redraw the app or alter screenshots to imply
features it does not have.

### Time demo, appearance switch, FAQ, and dialog

- Time demo: copy the complete `.time-demo` markup, slider label/help, IDs, and
  `data-*` hooks. Load `main.mjs` once. The three locations share one instant;
  the web slider previews 30-minute steps. Include its `noscript` screenshot.
- Appearance switch: copy the complete `.appearance-layout` pattern including
  image/caption IDs and `aria-pressed` buttons. It changes the app screenshot,
  not the website theme. Keep its default screenshot useful without JavaScript.
  Known incumbent limitation: at tablet widths (reproduced at 768px), the halo
  can intercept the Dark button. The reference neutralizes its pointer input;
  the homepage is unchanged. Check this boundary when reusing the pattern.
- FAQ: use native `details`/`summary` inside `.faq-list`, with the existing plus
  icon and open-state rotation. Do not add JavaScript to replace native toggling.
- iOS coming-soon dialog: keep native `dialog`, its labeled title/description,
  close forms, `data-ios` triggers, hidden-until-enhanced behavior, and no-JS
  availability text. Do not repurpose it as a generic modal or email capture.
- Each interactive pattern's IDs must be unique. The current JavaScript handles
  one time demo, one appearance preview, and one iOS dialog per page.

### Icons and unestablished components

Use the SVG symbols at the end of `index.html`; preserve the common stroke
treatment and hidden decorative icons. Keep the supplied logo and exported
icons. The existing country flags and sundial star do not establish emoji as a
general icon system.

There are no approved forms, pricing cards, testimonials, badges beyond the
demo's existing tag, or general-purpose card library. When requested content
needs a missing pattern, describe the gap and the smallest compatible extension
before implementation. A requested feature can authorize that extension; do not
ask for routine reuse decisions or add unrequested features.

## Do's and Don'ts

- **Do** begin new pages by mapping requested content to the recipes above.
- **Do** use the existing HTML, CSS, interactions, and real artwork as authority.
- **Do** preserve gradients, eyebrows, system typography, and other established
  treatments even when a general-purpose skill prefers another aesthetic.
- **Do** keep new content factual and product-specific; verify availability
  before changing release labels, platform promises, or download links.
- **Do** update this document and the reference when an intentional system
  extension is part of the brief; otherwise report documentation drift.
- **Don't** introduce a framework, component package, font service, or CSS reset
  to build a page from the current patterns.
- **Don't** add new colors, radii, button variants, decorative effects, or arbitrary
  spacing when an existing pattern satisfies the requested content.
- **Don't** treat every homepage section or ornament as required on every page.
- **Don't** add pricing, social proof, metrics, signups, or claims to fill a template.
- **Don't** change shared styles as a side effect of adding a page. A deliberate
  shared-style change needs a stated reason and review of every affected page.
