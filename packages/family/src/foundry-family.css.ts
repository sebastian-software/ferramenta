import { globalStyle } from "@vanilla-extract/css";

import { foundrySurface, foundryVars } from "./foundry.css.ts";

/* Foundry styling for the family overview: the tool picker, the engine catalog,
   disclosures, example switches and code pairs. */

const s = foundrySurface;
const heading = "#f8f4ec";
const pane = {
  background: "linear-gradient(180deg, #171a20 0%, #121419 100%)",
  border: "1px solid rgba(255, 255, 255, 0.12)",
  borderRadius: "7px",
  boxShadow: foundryVars.plateShadow,
};

/* ---------- Tool picker below the banner ---------- */
globalStyle(`${s} .mono-magazine > .mono-hero-after:has(> .mono-tool-picker)`, {
  paddingBlock: "14px 0",
});
globalStyle(`${s} .mono-edition > .mono-tool-picker`, {
  margin: 0,
  padding: 0,
  borderTop: "none",
  "@media": {
    "(max-width: 760px)": {
      gridTemplateColumns: "repeat(auto-fit, minmax(80px, 1fr))",
      gap: "4px",
    },
  },
});
globalStyle(`${s} .mono-tool-picker button`, {
  color: foundryVars.silver2,
  borderRadius: "5px 5px 0 0",
  transition: "background 0.15s ease, color 0.15s ease",
});
globalStyle(`${s} .mono-tool-picker button:hover`, {
  color: "#ffffff",
  background: "rgba(255, 255, 255, 0.05)",
  borderColor: foundryVars.seamStrong,
});
globalStyle(`${s} .mono-tool-picker button[aria-pressed="true"]`, {
  color: "#ffffff",
  background: "linear-gradient(180deg, transparent, rgba(228, 87, 36, 0.18))",
  borderColor: foundryVars.enamelBright,
});
/* The icon carries its size inline; a phone fits four in a row. */
globalStyle(`${s} .mono-tool-picker .mono-product-icon`, {
  "@media": {
    "(max-width: 760px)": { width: "52px !important", height: "52px !important" },
  },
});

/* ---------- Engine catalog ---------- */
globalStyle(`${s} .mono-catalog`, { ...pane, marginTop: "36px", overflow: "hidden" });
globalStyle(`${s} .mono-magazine .mono-catalog-entry`, { borderColor: foundryVars.seam });
globalStyle(`${s} .mono-magazine .mono-catalog-entry:first-child`, { borderTop: "none" });
globalStyle(`${s} .mono-catalog-entry summary`, {
  padding: "18px clamp(16px, 2.4vw, 32px)",
  // A fixed status column keeps every row on one grid.
  gridTemplateColumns: "58px 1fr 1.4fr 72px 32px",
  gap: "clamp(14px, 2vw, 30px)",
  color: foundryVars.silver2,
  transition: "background 0.15s ease",
  "@media": { "(max-width: 760px)": { gap: "4px 14px", gridTemplateColumns: "48px 1fr auto" } },
});
globalStyle(`${s} .mono-catalog-entry summary:hover, ${s} .mono-catalog-entry[open] summary`, {
  background: "linear-gradient(90deg, rgba(228, 87, 36, 0.13), transparent 70%)",
});
/* The entry clips its overflow, so the focus ring stands inside the row. */
globalStyle(`${s} .mono-catalog-entry summary:focus-visible`, { outlineOffset: "-3px" });
globalStyle(`${s} .mono-catalog-entry summary strong`, {
  fontSize: "clamp(22px, 2vw, 30px)",
  color: heading,
});
globalStyle(
  `${s} .mono-catalog-entry summary:hover strong, ${s} .mono-catalog-entry[open] summary strong, ${s} .mono-catalog-entry summary::after`,
  { color: foundryVars.enamelBright },
);
globalStyle(`${s} .mono-engine-status`, {
  justifySelf: "end",
  color: foundryVars.silver2,
  background: "rgba(11, 12, 15, 0.55)",
  border: `1px solid ${foundryVars.seam}`,
  boxShadow: "none",
  "@media": { "(max-width: 760px)": { justifySelf: "start" } },
});
globalStyle(`${s} .mono-catalog-entry .mono-spread`, {
  gap: "clamp(28px, 5vw, 72px)",
  padding: "clamp(20px, 2.4vw, 32px)",
  "@media": { "(max-width: 760px)": { padding: "16px" } },
});
globalStyle(`${s} .mono-catalog-entry h3`, { color: heading, fontSize: "1.25em" });
globalStyle(`${s} .mono-catalog-entry p`, { margin: "10px 0 20px" });

/* ---------- Disclosures, example switches and code pairs ---------- */
globalStyle(`${s} .mono-magazine details:not(.mono-catalog-entry) > summary`, { color: heading });
globalStyle(`${s} .mono-magazine summary::marker`, { color: foundryVars.enamelBright });
globalStyle(`${s} .mono-magazine details > p`, { color: foundryVars.silver2 });
globalStyle(`${s} .mono-spread .mono-examples`, {
  ...pane,
  padding: "clamp(16px, 2.2vw, 28px)",
});
globalStyle(`${s} .mono-examples [aria-live]`, { paddingBlock: "28px 12px" });
globalStyle(`${s} .mono-spread .mono-examples pre`, {
  fontSize: "clamp(15px, 1.5vw, 21px)",
  color: "#ebe6dc",
});
globalStyle(`${s} .mono-examples pre mark`, {
  background: foundryVars.enamel,
  color: "#16110e",
  borderRadius: "2px",
});
globalStyle(`${s} .mono-magazine .mono-code-pair`, {
  color: foundryVars.silver,
  gap: "clamp(18px, 2.4vw, 32px)",
  alignItems: "stretch",
});
globalStyle(`${s} .mono-magazine .mono-code-pair figure`, pane);
globalStyle(`${s} .mono-code-pair figure figcaption`, {
  color: "#f3eee5",
  fontWeight: 600,
  padding: "12px 20px",
  background: "linear-gradient(180deg, #242831 0%, #1b1e25 100%)",
  borderBottomColor: foundryVars.seamStrong,
});
globalStyle(`${s} .mono-magazine .mono-code-pair pre`, {
  color: "#ebe6dc",
  background: "transparent",
  padding: "clamp(18px, 2.4vw, 32px)",
});

export const foundryFamily = foundrySurface;
