---
name: Ferramenta
description: Monografie, the one page system of the family site, the engine homepages and their documentation.
colors:
  enamel: "#dc5726"
  enamel-light: "#ffbb65"
  enamel-dark: "#b73613"
  paper: "#f6f5f2"
  sheet: "#fcfbf9"
  ink: "#26231f"
  ink-2: "#57534c"
  ink-3: "#6d6961"
  steel: "#c9c6bf"
  steel-2: "#a9a59d"
  steel-3: "#8d897f"
  oxide: "#7a3a22"
  oxide-2: "#8e4a2c"
  oxide-wash: "#f3e9e3"
  code-highlight: "#f8f2ee"
  hair: "rgba(38, 35, 31, 0.16)"
  hair-2: "rgba(38, 35, 31, 0.09)"
typography:
  display:
    fontFamily: "Source Serif 4 Subhead, Georgia, serif"
    fontSize: "clamp(36px, 3.2vw + 12px, 58px)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  display-second:
    fontFamily: "Source Serif 4 Subhead, Georgia, serif"
    fontSize: "clamp(20px, 1vw + 14px, 28px)"
    fontWeight: 400
    fontStyle: italic
    lineHeight: 1.3
  headline:
    fontFamily: "Source Serif 4 Subhead, Georgia, serif"
    fontSize: "clamp(28px, 1.6vw + 16px, 38px)"
    fontWeight: 600
    lineHeight: 1.14
    letterSpacing: "-0.012em"
  magazine-title:
    fontFamily: "Source Serif 4 Subhead, Georgia, serif"
    fontSize: "clamp(52px, 6cqi, 80px)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.03em"
  banner:
    fontFamily: "Source Serif 4 Subhead, Georgia, serif"
    fontSize: "clamp(34px, 3.4vw, 56px)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.022em"
  chapter:
    fontFamily: "Source Serif 4 Subhead, Georgia, serif"
    fontSize: "clamp(28px, 3.1cqi, 42px)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.015em"
  bridge:
    fontFamily: "Source Serif 4 Subhead, Georgia, serif"
    fontSize: "clamp(19px, 1.7cqi, 23px)"
    fontWeight: 400
    fontStyle: italic
    lineHeight: 1.4
  label:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "12.5px"
    fontWeight: 600
    letterSpacing: "0.12em"
    textTransform: uppercase
  title:
    fontFamily: "Source Serif 4 Subhead, Georgia, serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.25
  standfirst:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "21px"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.62
  docs-body:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.68
  code:
    fontFamily: "ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.65
layout:
  column: "600px"
  wide: "1040px"
  full: "1240px"
  docs-column: "680px"
  header-height: "60px"
  menu-breakpoint: "960px"
  notes-breakpoint: "1180px"
---

# Design System: Ferramenta

Monografie ([ADR-0012](docs/adr/0012-monografie-engine-pages.md)) is the one page system of
ferramenta.dev, every engine homepage and the engines' documentation. Ground truth is the
shipped artifact: the stylesheets
([monografie.css](packages/family/styles/monografie.css),
[monografie-docs.css](packages/family/styles/monografie-docs.css),
[monografie-ardo.css](packages/family/styles/monografie-ardo.css)), the components in
[packages/family/src/](packages/family/src) (`Mono*.tsx`), and the pages that stack them
([app/routes/home.tsx](app/routes/home.tsx) and the kit at [app/routes/kit/](app/routes/kit)).
The members' marks and instruments come from [design/ferra/](design/ferra/README.md)
([ADR-0010](docs/adr/0010-ferra-design-system.md) for their making). The front matter copies
the `--mono-` tokens; the prose says where each goes.

## Overview

**Creative North Star: "The monograph"**

A page reads like a well-made monograph about one instrument. On product homepages the
instrument's photograph opens as a banner across the window, the promise set in light
letters on its dark, quiet left side; one reading column follows, narrow enough for comfortable lines, with notes
in the margins beside the passage they explain. Specimens of real output widen the column;
the navigation runs along the top on paper, edged in the instrument's own brushed steel. The serif speaks for the brand; the visitor's system face carries the reading.

**Key Characteristics:**

- One authored light scheme, homepages and documentation alike; no theme toggle.
- One reading column (600px at 19px on homepages, 680px at 18px in documentation) that widens
  to 1040px for specimens and 1240px for full-width drawings.
- Textures are materials, each with one job: the brushed steel edge of the navigation, the
  pale steel plate under a pausing chapter, the scraped cast iron surface plate under the
  installation, and the rust patina on the engine's own bar. The steel plate and the cast iron
  plate are one large photograph each, laid once over their whole area; a tiled texture
  shows its repeat as patches. The page never inverts into a dark chapter.
- Every demo shows real output of the published package; every comparison names the two to
  four best-known alternatives and links the full field.
- What a thing is comes first; where it comes from comes second.
- Two tiers: engines on their instruments, applications on light cards under their own logos.

## Colors

All colors are tokens on `.mono`, `.mono-header`, `.mono-footer` and `.mono-ardo`; a new color
is a token there, not a literal in a site's stylesheet.

- **Paper** (`--mono-paper`) is the ground of every page. **Sheet** (`--mono-sheet`) lifts code,
  examples, diagrams and paired specimens a step above it.
- **Ink** in three steps: `--mono-ink` for text and headings, `--mono-ink-2` for standfirsts
  and second lines, `--mono-ink-3` for captions, labels and metadata. All three hold 4.5:1 on
  paper and sheet.
- **Steel** in three steps for rules, tracks and quiet controls; the header's edge is the
  rendered steel itself (`--mono-steel-band`).
- **Oxide** (`--mono-oxide`, `--mono-oxide-2` on hover) for links, focus rings and the current
  page. **Oxide wash** marks a selected row or
  tab; **code highlight** (`--mono-code-highlight`) is the lighter wash behind a highlighted
  code line, so every GitHub Light token stays above 4.5:1 on it.
- **Hairlines** (`--mono-hair`, `--mono-hair-2`) divide; they never box. One line between two
  parts is enough: where an edge already separates them, such as the banner or a chapter's
  rule, the part between draws none of its own.
- **Enamel** (`--mono-enamel`, `-light`, `-dark`) is the orange of the product icons. On magazine
  pages ([ADR-0013](docs/adr/0013-magazine-components.md)) it marks the primary action, the
  chapter labels and the selected control, and nothing else: a comparison keeps the engine's own
  bar in oxide, and no box carries a colored edge.

## Typography

- **Source Serif 4 Subhead**, bundled under the OFL: Semibold for headings and the product
  name, Italic for the second headline line and the colophon. Headings wrap balanced and break
  a word only when it is wider than the column.
- **System UI** for reading text, standfirsts, navigation and labels.
- **System monospace** for code, figures in margin notes, release tags and file names.
- No third-party font service is contacted; faces load with `font-display: swap`.

## Layout

- The reading column is centered; margin notes stand beside their passage from 1181px and move
  into the text below.
- The sticky 60px header is paper, nearly opaque with a light blur, and spans the window above
  a 3px brushed steel edge. The release is a quiet version number, the family link a step
  quieter than the product's name, and a homepage may end the row with a small enamel
  “Get started” button (`start`), shown from 1280px, where even a long navigation leaves it
  room; below that the banner's own first action sits right under the header. Its contents
  follow the magazine spread (up to 1,400px, narrower in short windows). On desktop
  documentation pages, align the controls with the sidebar links and mirror the inset on the
  right. The opening photograph
  is static. Header links lead to pages, never to anchors on the homepage, and
  fold into a menu below 961px; GitHub is its mark at the end of the row, beside search. Just
  above 961px the header's spacing tightens so the links, the release, the family link, search
  and GitHub keep one row.
- Documentation takes Ardo's layout: Ardo's sidebar on the window's left edge, with one tab per
  section along its outer edge, the outline on the right edge, the article centered between
  them; prose keeps 680px at 18px. The panels keep Ardo's widths up to 1280px and grow by up to
  80px and 60px toward 1600px. Both side panels stay in view under the header. Below
  1024px the sidebar folds into Ardo's menu, which then also carries the header's links, and
  the Monografie menu steps aside.
- Paired specimens are two separate sheets with a gap, not the facing pages of a book. A
  directed pair, such as a source and its rendered output, sets `flow` on `MonoFacing`: one
  oxide arrow between the sheets points from source to result. Two views of equal rank, such
  as light and dark colors, have no arrow.
- Paired specimens stack on narrow screens, the flow arrow then pointing down; on phones a
  comparison chart puts each name above its bar.

## Elevation, shape and motion

- Sheets carry a hairline ring and one soft shadow (`--mono-sheet-ring`); nothing floats higher.
- Corners are 2px at most; the instruments bring their own rounded machining.
- Engraved hairlines (`MonoEngraving`) divide sections, one of five lines in oxide.
- Motion is small and optional: a comparison chart grows its bars once when it comes into
  view. Under `prefers-reduced-motion` every transition and animation is off.

## Components

The kit at `/kit/` renders every part with an invented tool; `/kit/docs/` is a sample
documentation page in an engine site's shell.

- **Chrome:** `MonoPage`, `MonoHeader` (product, links, release, the family link, host
  actions such as search), `MonoFooter`.
- **Homepage parts:** `MonoOpening` (the instrument as plate, kicker, two-line title,
  standfirst, actions, facts), `MonoSection`, `MonoPassage` with notes, `MonoLeadIn`,
  `MonoWide`, `MonoFacing` and `MonoSheet`, `MonoTerms`, `MonoProofs`, `MonoCards` and
  `MonoCard`, `MonoBarChart` with `MonoSegmented` and `MonoTableView`, `MonoColophon`,
  `MonoClosing`, `MonoAction`, `MonoEngraving`.
- **Family overview:** `MonoEngineCatalog` (every engine on its own plate, in editorial order,
  with live release facts and relations), `MonoApplications` (light cards under each
  application's own logo), `MonoWorkshop` (the workshop's two brands, unchanged).
- **Documentation:** `MonoArdoSite` (Ardo's sidebar, section tabs and outline; from
  `ferramenta-family/ardo`), `MonoReadingLayout`, `MonoSectionRail`, `MonoGuideNavigation`,
  `MonoReadingTable` (named after its caption or heading), `MonoTable`, `MonoBenchmarkTable`,
  `MonoComparisonTable`, `MonoMeasured`, `MonoBars`, `MonoCode`, `MonoRenderedCode`,
  `MonoCodePair`, `MonoDiagram`, `MonoExample`, `MonoToggle`, `MonoSelect`, `MonoTabs`,
  `MonoSteps`, `MonoChoices`, `MonoFeatureGrid`, `MonoColumns`, `MonoMedia`, `MonoArticle`.
- **Product icons:** Use the compact drawing in the header at 32 px and in the family link and footer at 24 px. See [ADR-0013](docs/adr/0013-magazine-components.md).
- **Identity:** the `.ferra-mark`, `.ferra-instrument` and `.ferra-workshop-logo` pictures,
  placed by `ferra-assets.css`; the line icons of `Mark` and `MarkDefs`.

## Do's and Don'ts

### Do:

- **Do** open a member's page with its instrument, centered, and say what the thing is before
  where it comes from.
- **Do** keep reading text in one column and put asides in margin notes.
- **Do** show real output of the published package in specimens, produced by the site's own
  scripts.
- **Do** keep rust to the engine's own bar; the primary action is an enamel plate with a dark rim and ink lettering, every page alike.
- **Do** keep the rows where the project is behind in a comparison, say every mark in words,
  and put a `MonoMeasured` under every measurement.
- **Do** make anything that scrolls sideways reachable by keyboard, and give every region a
  name of its own.
- **Do** show applications on light cards under their own logos, in their own colors.
- **Do** put a pattern two members' sites need into the package, with a specimen in the kit.

### Don't:

- **Don't** add a texture, a material or a second accent color without a decision record.
- **Don't** draw annotation arrows, numbered balloons or invented mappings onto a specimen;
  the flow arrow sits between two sheets, never on one.
- **Don't** repeat a factor, timing, percentage or test count on the family site.
- **Don't** draw the members as a chain or a pipeline, or imply an entry point.
- **Don't** put a foreign logo on steel or rust, and don't recolor it.
- **Don't** put a theme toggle on a page.
- **Don't** use a real member's figures or a real contender's name in a kit specimen.
- **Don't** invent stars, counts, testimonials or press.
- **Don't** caption a specimen to say it is real output; every specimen is, so the caption
  explains what to look at. Where the output comes from belongs in the site's README.

## Magazine components

The [component gallery](app/routes/kit/components.mdx) shows the opt-in homepage layout
from [ADR 0013](docs/adr/0013-magazine-components.md). Import the components
from `ferramenta-family/monografie` and load `ferramenta-family/monografie.css`
in the shell. In MDX, `export default MonoMagazine` wraps the whole story
inside the site's existing `MonoPage`.

Use one `MonoMagazineHero` followed by `MonoChapter` sections. Give each
chapter a stable anchor, a short label without a number and one idea.
The chapter heading is quieter than the banner's, and every heading without a
photograph starts at the left edge; `align="end"` is kept for existing pages
and renders as `start`. A chapter with a `photo` runs it to the window edge on
its side. A heading of up to about 45 characters takes at most two lines from
761px up, in the banner as in a chapter; shorten a longer one before making
the type smaller.
Chapters stand on paper; `tone="steel"` lays a chapter on a pale brushed plate
to pause for a demonstration, at most two or three times a page. The page never
inverts: `graphite` is kept for existing pages and renders as steel. From 1100px
a chapter head without a photograph spans the spread, the heading in one column
and the lead in the other. Heads, pairs, notes, figures, cards and photographs
share one gutter (`--mono-gutter`), so rows of two or three columns start on the
same lines all the way down the page. Rows stand `--mono-chapter-gap` apart. Open a chapter with a `bridge`, one italic sentence that
carries the reader over from the chapter before. The magazine's spacing comes
from the chapter's grid: its children keep no outer margins. Use `MonoExampleSwitch`
for related examples. A `MonoToolPicker` leaves selection state with its
parent so it can update a preview or a catalog. Include a text label with
each decorative `MonoProductIcon`. Rebuild both SVG sizes with
`node design/ferra/build-product-icons.mjs` after editing the drawings.

The family homepage uses `MonoFamilyShowcase` for the opening. It places
the selected instrument on the left and the title, pitch and actions on the right from 961px. At smaller widths the instrument comes first, with at least 28px of space above and below it. The tool picker spans both columns. Pair it with `MonoEngineCatalog`
in `collapsible` mode to keep the catalog compact and retain direct links
to each engine. Default catalogs on other sites keep the instrument plates.

### Product homepages

Start with [the product template](app/kit/ProductExample.tsx) at
`/kit/product/`. The [MDX gallery](app/routes/kit/components.mdx) shows
the same components with source. Load the shared styles in the shell.
Keep the page responsible for copy, examples, links and measurements.
Put layout, responsive rules, selection state and keyboard behavior in the
package. When a second site needs a variation, add a prop or a shared part
and exercise it in the gallery before adding site-specific CSS.

- `MonoProductPage` owns the opening, guide links and final installation
  chapter. Reserve `#install` for it. Compose the story with `MonoChapter`.
  The installation's commands and `install.after` lie on a scraped cast iron surface plate.
  `close` adds one large italic line after the installation with the way into
  the guide.
- The hero's `photo` opens as a 21:9 banner across the window. Give it the
  product's `banner` master: the instrument in the right half and a calm,
  dark left side for the promise in light letters, so no text and no overlay
  lies on the instrument. Never fade the photograph out toward the paper.
  Without a master the opening photograph darkens toward its left edge. The
  `subtitle` is the
  page's heading; `title` and `kicker` lead the line above it. Up to four
  `figures` follow the banner, each a proven number that links to the chapter
  that shows it. Below 761px the photograph leads and the words follow in ink
  on paper.
- `MonoSpread` lays out two children. Use `leading`, `balanced` or
  `trailing` to change the measure. Keep the mobile reading order in JSX.
  Use `MonoActions` for destinations and `MonoDisclosure` for optional detail.
- `MonoDemo` pairs literal source with React output. Use `MonoExampleSwitch`
  for a single changing result. Keep example values stable and unique.
- `MonoBenchmark` takes elapsed times relative to a 1× reference and
  renders one task at a time as both bars and a table. Supply the actual
  measurement conditions and link to reproducible results on product sites.
- `MonoInstall` takes one or more commands. Use stable runtime identifiers.
  A single command needs no switch. A command's `note` stands below it as a
  caption; `install.after` holds what belongs between the command and the
  guide links, such as the smallest working call per runtime.
- `MonoBeside` puts a small illustration, at most 240px high, on the right of the
  text it explains. An illustration shows the look at a glance; only a specimen
  that readers compare in detail takes the full width.
- `MonoAsides` sets two to four `MonoAside` notes in a row: a label, two or
  three sentences and a link. Prefer them to a list of terms or a stack of
  disclosures.
- `MonoFigures` sets a few facts in large figures. Product sites only, and
  only figures the site can back up; the family page names no figures.
- `MonoQuestions` gathers background questions near the end of a page,
  before installation. A disclosure that explains its own specimen stays
  beside it.
- `MonoInterlude` runs a photograph across the window between two chapters.
  `MonoPhotoSheet` lays a specimen over a photograph's lower corner, square
  to the page, never tilted.
