# Foundry Edition Homepage Playbook

This playbook captures the design, positioning, copywriting, and technical
learnings from upgrading the Ferromark homepage (`ferromark.dev`) to the dark
metallic **Foundry Edition** and extracting its shared Vanilla Extract
primitives into `ferramenta-family`.

Every Ferramenta engine homepage should apply these standards while grounding
every headline, benchmark, and interactive specimen in verified facts from its
own repository.

## 1. Research the Engine Before Writing a Word

Before touching layout or copy, read the project's own primary sources:

- `README.md`, architecture/decision records (`docs/adr/`, `docs/arch/`, `docs/decisions/`),
  and conformance/oracle test suites
- Measured benchmark reports and scripts (never invent numbers or cite outdated figures)
- Existing `homepage/` or `docs/` content, verification scripts (such as `verify-build.mjs`),
  and bespoke photography assets

Identify the engine's **3 to 5 strongest verified USPs** — concrete things a
technical decision-maker cares about:

- Category-defining speed backed by measured comparisons (and honest scope/caveats)
- Compatibility guarantees, oracles, or standards compliance (for example,
  drop-in API parity, differential test suites, deterministic output)
- Native architectural advantages (zero browser/PDFium/Wasm/C-ABI dependencies,
  build-time precompilation, bounded resource budgets, source preservation, etc.)
- Real production proof (which Ferramenta applications or sibling engines depend on it)

## 2. Hero Positioning & Visual Discipline

- **No generic fluff.** Never open with soft filler like _"Fast X for modern builds"_
  or _"A better tool for developers"_. Lead with the strongest truthful category
  claim in 5–8 punchy words (for example: _"The fastest, most feature-rich Markdown engine."_).
- **Immediate adjacent proof.** Pair the H1 directly with one crisp sentence naming
  the runtime targets, verified competitive/oracle position, and core value proposition.
- **Protect the Hero photograph.** Keep Hero typography strictly inside the left
  dark scrim (`45%` width) so headline, lead, and install command never collide with
  the studio photograph/instrument on the right.
- **Hide the top folio pill.** Foundry automatically suppresses `.mono-folio` above
  the H1 so the hero starts cleanly with the headline.
- **Install right in the Hero.** Render `<MonoHeroInstall />` directly inside the
  hero slot with the primary CLI/package commands (`Rust` / `Node.js` / `CLI` as
  applicable for that engine) and copy button.
- **Bold hero scale.** Use a confident display headline (`clamp(36px, 3.85vw, 58px)`,
  tight tracking) that commands attention without wrapping onto 4 lines.

## 3. Page Rhythm, Headings & Photography

- **No uppercase chapter eyebrow labels.** Foundry suppresses chapter eyebrows so
  every section opens cleanly on its H2.
- **Keep H2s to 1–2 crisp lines.** Every chapter heading should state a concrete
  outcome or technical property, not an abstract label.
- **Never stack heavy dark UI boxes back-to-back.** Break visual density with the
  engine's bespoke workshop photography spreads (`MonoSpread`, `MonoPhotoSheet`).
  Follow a calm cadence:
  1. Hero (`MonoMagazineHero` + `MonoHeroInstall`)
  2. Immediate real-world interactive specimen (`Input → Output`) + photography spread
  3. Capability overview (`MonoCapabilityGrid`, 3–6 cards jumping to deep dives)
  4. Evidence & benchmarks (`MonoRaceChart` + `MonoModal` for dense data tables & methodology)
  5. Architecture / standards / compatibility layers (`MonoLayerStack`, ordered top-to-bottom `L1 → L4`)
  6. Interactive capability workbench (`MonoWorkbench` + `MonoStagePair` + `MonoSubBar`)
  7. Dedicated non-syntax trust/safety/deployment/pipeline chapter (when applicable)
  8. Install & quick-start (`MonoInstall`)
  9. Luminous Light-Theme Ecosystem Finale (`MonoEcosystemFinale` via `MonoProductPage` `finale` prop)
- **Preserve every bespoke photograph.** Do not discard or replace the engine's
  existing `ferramenta-family/photography/<engine>` images; weave them into spreads
  and the finale provenance block.

## 4. Benchmarks & Data Tables (`MonoRaceChart` + `MonoModal`)

- **Never cap or truncate slow competitors.** `MonoRaceChart` computes a dynamic
  `niceScale()` automatically so every bar renders proportionally to real data.
- **Include relevant upstream & peer baselines.** If the engine succeeds or forks an
  established project (Oniguruma, Shiki, Mermaid, Hunspell, GNU gettext, zlob,
  OX-Content, etc.), show it transparently in the comparison when measured.
- **Keep the main scroll scannable.** Put dense multi-corpus tables, hardware specs,
  and full benchmark methodology inside `<MonoModal>` dialogs triggered by
  `monoGhostButton` actions in the chart footer — keep children mounted while closed
  so static prerender and link/build verification scripts can still inspect them.

## 5. Architectural Layer Stacks (`MonoLayerStack`)

- **Always order top-to-bottom (`L1 → L4`).** Match natural scroll reading order:
  Core Foundation (`tone="core"`) at the top, Standards/Compatibility (`tone="standard"`)
  second, Opt-in Capabilities (`tone="optional"`) third, Integrations/Ecosystem
  (`tone="ecosystem"`) at the bottom. Never render stacks bottom-up.

## 6. Interactive Workbench (`MonoWorkbench` + `MonoStagePair` + `MonoSubBar`)

- **Eliminate "box soup."** Never nest multi-card grids or 10+ bordered mini-cards
  inside workbench tabs.
- **One calm uniform studio stage per tab.** Every tab uses `<MonoStagePair>`
  (`Input → Output`) with at most one single-row borderless `<MonoSubBar>` (3–6
  grouped pills + optional right-aligned guide link) and one borderless caption line.
- **Order tabs by developer impact.** Lead with the most visually compelling or
  differentiating capability first (for example, Ferromark opens with Code & Diagrams
  before syntax extensions).
- **Use realistic, idiomatic specimens.** Avoid toy `foo`/`bar` examples or
  artificial boilerplate (for example, show MDX with pre-registered components in
  real documentation prose instead of synthetic `import` statements).
- **Keep non-syntax concerns out of a syntax workbench.** Analysis, security,
  resource budgets, CI integration, or deployment invariants belong in their own
  dedicated chapter — never shoehorned into a syntax tab.

## 7. Dark-Mode Code, Diagrams & SVGs

- **Syntax highlighting:** Import `foundryTheme` from `ferramenta-family/syntax` in
  build-time highlighting scripts so source panes match Foundry's obsidian palette.
  (`ferramenta-family/syntax` ships plain ESM `.js` + `.d.ts` so bare Node 24
  build scripts can import it directly from `node_modules`.)
- **Light-theme rendered specimens on obsidian:** When showcasing rendered output
  produced with a light theme inside a dark pane, cleanly adapt the code block
  surface or render directly with `foundryTheme` so text contrast stays high.
- **Inline SVG diagrams:** Override inline SVG ID styles (such as Mermaid/Ferrigura
  root `<style>` blocks) cleanly in the engine's specimen stylesheet so edges,
  strokes, fills, and labels remain crisp on dark backgrounds.

## 8. Luminous Light-Theme Finale (`MonoEcosystemFinale`)

Pass `<MonoEcosystemFinale product="<engine>" ... />` to `MonoProductPage`'s
`finale` prop so it renders **after** `#install` as a full warm-paper light band:

- Light-ground brand logos (`Palamedes`, `Ardo`, `Dalo`, `Sebastian Software`,
  `Sebastian Consulting`) render natively on white with zero awkward dark-mode cutouts.
- Dynamically lists sibling Ferramenta engines via `familyTiers(product).engines`
  and direct application users via `<MonoApplications engine={product} />`.
- Carries truthful provenance/upstream attribution (`provenance` prop) — always
  credit upstream inspirations or reference projects honestly.
- Always keeps links to **Sebastian Software** (`oss.sebastian-software.com`) and
  **Sebastian Consulting** (`sebastian-consulting.com`) via `<MonoWorkshop />`.

## 9. Technical Wiring (`ferramenta-family` v4 Source Package)

`ferramenta-family` v4 ships **raw TypeScript/TSX and Vanilla Extract `*.css.ts`**
(with plain `.js` + `.d.ts` for bare-Node entry points `./registry` and `./syntax`).

1. **Pin dependency in `homepage/package.json` (or `docs/package.json`):**
   ```json
   "ferramenta-family": "github:sebastian-software/ferramenta#<MERGED_SHA>&path:/packages/family"
   ```
   Ensure `ardo` is `>=6.6.0` (Ardo's Vite config already enables
   `@vanilla-extract/vite-plugin` automatically — **no `ardo.config.ts` changes**
   are needed for the site build).
2. **Enable Foundry theme in `app/root.tsx`:**
   Pass `homeTheme="foundry"` to `<MonoArdoSite>` (or `<MonoArdoLayout>`).
   Documentation pages (`/guide/...`, `/reference/...`, `/adr/...`) automatically
   remain on the calm light Monografie reading theme.
   A site with its own shell puts `foundrySurface` on `MonoPage` instead, as the
   family homepage does. Import the Monografie stylesheets before the components:
   Foundry's rules override them at the same specificity.
3. **Import shared components from `ferramenta-family/monografie`:**
   - `MonoHeroInstall`, `MonoCapabilityGrid`, `MonoRaceChart`, `MonoLayerStack`
   - `MonoWorkbench`, `MonoStagePair`, `MonoSubBar`
   - `MonoModal`, `MonoEcosystemFinale`, `MonoFinaleBand` (the finale's light
     ground for chapters of your own)
   - `foundrySurface`, `foundryVars`, `monoGhostButton`
4. **Standalone Vite SSR test scripts:** If a repo runs standalone Vite SSR test
   scripts outside Ardo (for example `test-homepage-samples.mjs`), add
   `"@vanilla-extract/vite-plugin": "^5.2.6"` to `devDependencies` and configure
   `plugins: [vanillaExtractPlugin({ identifiers: "short" })]` plus
   `ssr: { noExternal: ["ferramenta-family"] }` in `createServer(...)`.
5. **Keep local CSS minimal:** Put only engine-specific specimen rules in the
   local stylesheet; rely on `ferramenta-family` Vanilla Extract components for
   chrome, modals, race charts, layer stacks, workbenches, capability grids, and
   the light-theme finale. Note: if a custom `verify-build.mjs` CSS checker splits
   selectors on `,`, avoid `:is(a, b)` inside hand-written CSS and use explicit
   comma-separated class selectors.

## 10. Verification & Truthfulness Checklist

Before opening a PR for an upgraded engine homepage, verify:

- [ ] Every metric, benchmark bar, conformance count, and capability claim matches
      checked-in evidence in the repository (no invented numbers, no stale claims).
- [ ] Upstream attribution and license notices are preserved verbatim.
- [ ] All bespoke photography assets remain wired and verified.
- [ ] All repository checks pass cleanly: formatting (`oxfmt --check`), typecheck
      (`tsc --noEmit`), linting (`oxlint` + `eslint --max-warnings=0`), site build
      (`ardo build`), link/build verifiers (`verify-build.mjs` / `ferrolink`), and tests.
- [ ] Documentation subpages still render in the light Monografie reading theme.
- [ ] Copy, code, and Conventional Commits use US English.
