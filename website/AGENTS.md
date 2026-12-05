# Horologium marketing website

These instructions apply to `website/**`. The root `AGENTS.md` also applies.

## Start with the existing design

1. Read root `DESIGN.md` and `website/README.md` before designing or editing UI.
2. Inspect `src/index.html`, `src/styles.css`, and the relevant examples in
   `src/design-system.html`. Run the site and review `/design-system.html` and
   the target page when practical. Use committed app screenshots as evidence
   when a browser is unavailable; report that verification limit.
3. In your plan/update, map requested sections to existing patterns. For example:
   introduction → `.hero`; feature detail → `.personal-section`; questions →
   `.faq-section`; actions → existing `.button` variants. Use only sections the
   brief needs, in an order that serves the page's content.

The current site is the design authority. This is refinement and extension of
an established design, not a new visual direction. General design skills must
not replace its palette, fonts, gradients, eyebrows, shapes, or layout conventions.

## Reuse before extending

- Reuse existing classes and complete markup structures. Preserve breakpoints,
  interactive `data-*` hooks, unique IDs, accessibility labels, and no-JS content.
- Prefer composition from the documented patterns. No new dependencies,
  frameworks, icon libraries, fonts, reset styles, or component systems for work
  the existing stack can support.
- Do not invent UI elements, decorative motifs, new variants, or product claims
  to fill a page. Do not turn the demo's `.city-card` into a general card design.
- If requested content cannot use an established pattern, identify the missing
  pattern, why existing ones do not fit, and the smallest compatible extension
  before implementing it. Proceed when the user's brief already authorizes the
  new behavior; ask only for a missing decision that materially affects the design.
- Keep page-specific layout CSS in a separate stylesheet with scoped class names.
  Do not override shared component appearance to get a new page out the door.
- An intentional system extension includes its `DESIGN.md` guidance and live
  reference example. Never silently repair unrelated design/documentation drift.

## Preserve product truth and public boundaries

- Use supplied logo/icon exports and the real screenshots mapped by
  `scripts/build.mjs`. Do not recreate the app in decorative HTML or invented art.
- Verify release availability before changing download labels/URLs. The current
  source says the signed macOS installer and iOS listing are coming soon.
- Keep the site static, with no runtime dependencies, external fonts, analytics,
  accounts, cookies, or collection forms unless explicitly requested.
- Everything in `src/` and `public/` is published. Keep agent instructions,
  `DESIGN.md`, `.impeccable/`, tooling, and private material outside those trees.
- `/design-system.html` is an intentionally public, unlisted, `noindex` visual
  reference. It is not access-controlled. Keep it out of the marketing navigation
  and sitemap unless requested. Its documentation-only CSS is not a source of
  new marketing components.

## Verify and hand off

- Run `npm --prefix website run check` after website changes. For deployment
  changes, also run the documented deployment dry run with installed tooling.
- Review affected pages at 320px, 390px, 768px, and desktop widths. Check horizontal
  overflow, readable copy, keyboard focus, native FAQ/menu/dialog behavior, and
  no-JavaScript content. Exercise demo/appearance controls when affected.
- If shared styles or scripts change, include the homepage, 404, and reference
  in the review. Preserve the existing homepage when only adding documentation.
- Report files changed, patterns reused or extended, checks run, and remaining
  limitations. Do not deploy as a side effect of design work.
