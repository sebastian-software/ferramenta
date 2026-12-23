# 0013. Magazine components for Monografie

Accepted for the family homepage and kit, 2026-12-12. Amends [0012](0012-monografie-engine-pages.md)
for pages that opt in through `MonoMagazine`.

The December studies put the instrument between navigation and title. Give
the static image the full spread on open paper. Pair a short headline and explanation across a
1,400 px spread. At phone widths, read down the page in source order.

The illustrated product icons carry orange enamel. Repeat that accent in
the primary action, chapter labels and selected tool. A graphite chapter
can isolate a demonstration. Keep the existing type, paper and header.
The icons are an additional choice for selectors. The identity marks,
favicons and foreign logos keep their roles.

Ship these parts in the shared Monografie entry and exercise them in
[the MDX gallery](../../app/routes/kit/components.mdx). Adoption is per page.
Existing openings, documentation and reading layouts remain available.

## Amendment 2026-12-12

Use the compact illustrated product icon beside the product name in the shared
header (32 px), family link and footer (24 px). Keep the existing browser and
touch icons, identity assets and workshop logos. This lets the navigation and
the tool picker identify each engine with the same drawing.

## Shared header alignment · 2026-12-14

The steel band continues across the window. Center its contents on the same
responsive measure as the magazine spread, including the height limit. On desktop documentation pages,
align the header with the sidebar menu and mirror its inset on the right.
A cross-document view transition moves the controls over 280ms while the page
fades over 180ms. Use the normal page change for reduced motion and small screens. Ardo's sidebar and outline still sit at the edges
of the viewport. The opening photograph can shrink further in short windows.

## Opening spread · 2026-12-16

A full-width photograph pushed the product name and first action below the fold on a 1,440 × 800 display. At 961 px and up, give the complete photograph and the introduction equal columns. Keep the tool picker below both. The header and page share a 1,400 px maximum and narrow together in short windows. Keep the original reading order at smaller widths.

## Amendment 2026-12-17

The first engine pages on the magazine showed its limits: twelve chapters in
one pattern, chapter headings nearly as large as the product name, and the
enamel spreading to tables, links and box edges. The Palamedes site showed
that a magazine reads as one through calm headings, alternating spreads and
small editorial parts, not through size.

- Chapter headings use the `chapter` size in DESIGN.md, with nearly normal
  letter spacing; the product name stays the largest line on the page.
- A chapter's label, heading and introduction share one column on either
  side of the spread (`align`); a chapter photograph runs to the window edge.
- Labels carry no numbers. A `bridge` sentence connects a chapter to the one
  before it.
- Chapters stand on paper or graphite. `tone="sheet"` renders as paper,
  because the sheet lifts specimens.
- Enamel stays on the primary action, chapter labels and selected control. No
  box carries a colored side stripe; the command and examples are sheets.
- New parts: `MonoAsides`, `MonoFigures`, `MonoQuestions`, `MonoInterlude` and
  `MonoPhotoSheet`.

The animated thread, tilted notes, the floating header and colored fields of
the Palamedes site stay with Palamedes: the steel band, paper and graphite
remain Monografie's.

## Banner opening, paper header and materials · 2026-12-17

A review of the engine pages found the steel band dated: a gradient with gloss
and shadow, a release tag that looked like an input field and a family link
that competed with the product's name. The boxed opening photograph and the
inverted graphite chapters held the pages back as well. The owner chose a paper
header with a steel edge, a banner opening and material instead of inversion.

- The header is paper, nearly opaque with a light blur, above a 3px edge of the
  rendered steel. The release is a quiet version number; the family link is a
  step quieter than the product's name. A homepage may add a small enamel
  "Get started" button through `start`. It shows from 1280px only: between
  961px and 1240px a long navigation pushed the header's actions past the
  spread, and the banner's first action sits right below anyway.
- The opening photograph runs across the window as a 21:9 banner. Each product
  gets a banner master from Nano Banana 3, recomposed from its opening master:
  the instrument in the right half and a dark, quiet left side where the words
  stand in light letters, so no text and no overlay lies on the instrument. A
  photograph that fades out toward the paper was tried and rejected. The promise is the page's
  heading; the product's name leads the line above it. This supersedes "the
  product name stays the largest line on the page" above.
- Up to four proven figures follow the banner, each linked to its chapter.
- From 1100px a chapter head spans the spread: the heading in one column and
  the lead in the other.
- The page never inverts. `tone="steel"` lays a chapter on a pale brushed steel
  plate, and `graphite` renders as steel. The installation's commands lie on a
  scraped cast iron surface plate. The questions chapter rests on a sheet, and
  `close` ends the page with one large line and the way into the guide.
- The primary action is an enamel plate with a dark rim, a glazed top light and
  ink lettering; the secondary action is a paper plate in a steel rim. The rust
  patina stays on the engine's own bar.

## Foundry Edition homepages · 2026-12-23

The engine homepages moved to the dark Foundry Edition, and the family homepage
was the last one still on paper. The owner chose the same look for it. This
supersedes "the page never inverts" above for homepages on the Foundry surface.

- A Foundry homepage is dark as a whole. It is a surface for the page, not a
  tone for one chapter, and there is no theme toggle.
- It closes on `MonoFinaleBand`, warm light paper. Foreign logos (the
  applications' and the workshop's) stand there in their own colors, never on
  the dark ground.
- Documentation and the kit stay on the authored light scheme.
- Load the Monografie stylesheets before the components. Foundry's rules
  override them at the same specificity, so the order decides.

The [playbook](../foundry-homepage-playbook.md) has the details.
