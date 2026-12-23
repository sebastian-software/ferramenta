import { createThemeContract, style } from "@vanilla-extract/css";

/** Typed design tokens for the dark metallic Foundry surface. */
export const foundryVars = createThemeContract({
  iron: null,
  ironDeep: null,
  steelDark: null,
  steelMid: null,
  steelHi: null,
  silver: null,
  silver2: null,
  silver3: null,
  enamel: null,
  enamelBright: null,
  enamelDeep: null,
  seam: null,
  seamStrong: null,
  specTop: null,
  plateShadow: null,
});

/**
 * Monografie's own tokens on the dark surface. `.mono-header` and `.mono-footer`
 * declare the light ones again, so Foundry sets these on the page and on both.
 */
export const foundryPalette = {
  "--mono-paper": "#111214",
  "--mono-sheet": "#171a20",
  "--mono-ink": "#f2eee6",
  "--mono-ink-2": "#bab5ab",
  "--mono-ink-3": "#8e8980",
  "--mono-oxide": "#ff8547",
  "--mono-oxide-2": "#ffa36c",
  "--mono-oxide-wash": "rgba(228, 87, 36, 0.2)",
  "--mono-hair": "rgba(255, 255, 255, 0.11)",
  "--mono-hair-2": "rgba(255, 255, 255, 0.07)",
  "--mono-steel-3": "#6c727c",
  "--mono-sheet-ring": foundryVars.plateShadow,
};

/** Root class applied to a Foundry homepage (keeps docs pages on light paper). */
export const foundrySurface = style({
  minHeight: "100vh",
  vars: {
    [foundryVars.iron]: "#111214",
    [foundryVars.ironDeep]: "#0b0c0e",
    [foundryVars.steelDark]: "#181a1f",
    [foundryVars.steelMid]: "#22262d",
    [foundryVars.steelHi]: "#2f343d",
    [foundryVars.silver]: "#f2eee6",
    [foundryVars.silver2]: "#bab5ab",
    [foundryVars.silver3]: "#8c877d",
    [foundryVars.enamel]: "#e45724",
    [foundryVars.enamelBright]: "#ff8547",
    [foundryVars.enamelDeep]: "#ad340e",
    [foundryVars.seam]: "rgba(255, 255, 255, 0.09)",
    [foundryVars.seamStrong]: "rgba(255, 255, 255, 0.16)",
    [foundryVars.specTop]: "inset 0 1px 0 rgba(255, 255, 255, 0.11)",
    [foundryVars.plateShadow]:
      "inset 0 1px 0 rgba(255, 255, 255, 0.09), inset 0 0 0 1px rgba(255, 255, 255, 0.06), 0 24px 52px -24px rgba(0, 0, 0, 0.85), 0 4px 12px -4px rgba(0, 0, 0, 0.55)",
    ...foundryPalette,
  },
  background: [
    "radial-gradient(ellipse 90% 45% at 50% 0%, rgba(228, 87, 36, 0.08), transparent 65%)",
    "linear-gradient(180deg, rgba(17, 18, 20, 0.94), rgba(14, 15, 17, 0.97))",
    "var(--mono-cast-iron) center top / 1600px auto repeat-y",
    "#111214",
  ].join(", "),
  color: foundryVars.silver,
});

/** Reusable machined secondary button shared across Foundry decks and stacks. */
export const ghostButton = style({
  font: "600 13px/1 var(--mono-sans)",
  color: foundryVars.silver,
  background: "linear-gradient(180deg, #2b2f37 0%, #1d2026 100%)",
  border: "1px solid rgba(255, 255, 255, 0.16)",
  borderRadius: "4px",
  padding: "10px 15px",
  cursor: "pointer",
  boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 6px 16px -8px rgba(0, 0, 0, 0.75)",
  transition: "background 0.15s ease, border-color 0.15s ease, color 0.15s ease",
  ":hover": {
    background: "linear-gradient(180deg, #ff8b4c 0%, #e45724 70%)",
    borderColor: "#ffab7a",
    color: "#16110e",
  },
});
