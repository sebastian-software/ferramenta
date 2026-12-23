import { globalStyle } from "@vanilla-extract/css";

import { foundrySurfaces } from "./foundry-surfaces.css.ts";
import { foundryPalette, foundrySurface, foundryVars, ghostButton } from "./foundry.css.ts";

/* Scoped Foundry surface styling for shared Monografie chrome, hero, chapters,
   and controls. Re-exports foundrySurface so importing it pulls both sheets. */

const s = foundrySurfaces;

/* ---------- Base links & inline code ---------- */
globalStyle(`${s} a`, {
  color: foundryVars.enamelBright,
  textDecorationColor: "rgba(255, 133, 71, 0.45)",
});
globalStyle(`${s} a:hover`, { color: "#ffb180", textDecorationColor: "#ffb180" });
globalStyle(`${s} p code, ${s} li code, ${s} td code`, {
  background: "rgba(255, 255, 255, 0.08)",
  color: "#f6efe4",
  padding: "2px 6px",
  borderRadius: "3px",
  border: "1px solid rgba(255, 255, 255, 0.08)",
});

/* ---------- Header, actions & footer ---------- */
/* Both declare Monografie's light tokens themselves, so the surface's dark ones
   would stop at their edge: the folded menu, its button and the focus rings
   read these. */
globalStyle(`${s} .mono-header, ${s} .mono-footer`, { vars: foundryPalette });
/* Ardo's search button and mobile panel read Ardo's tokens, which resolve to
   the light scheme on the document root. */
globalStyle(`${s} .mono-header`, {
  vars: {
    "--ardo-color-brand": "var(--mono-oxide)",
    "--ardo-color-brandSubtle": "var(--mono-oxide-wash)",
    "--ardo-color-accent": "var(--mono-oxide)",
    "--ardo-color-ring": "var(--mono-oxide)",
    "--ardo-color-bg": "var(--mono-sheet)",
    "--ardo-color-bgSoft": "#262a32",
    "--ardo-color-bgMute": "#262a32",
    "--ardo-color-text": "var(--mono-ink)",
    "--ardo-color-textLight": "var(--mono-ink-2)",
    "--ardo-color-textLighter": "var(--mono-ink-3)",
    "--ardo-color-border": "var(--mono-hair)",
    "--ardo-color-borderLight": "var(--mono-hair-2)",
    "--ardo-color-divider": "var(--mono-hair-2)",
    "--ardo-color-sidebarBg": "var(--mono-sheet)",
    "--ardo-color-sidebarRailBg": "var(--mono-paper)",
  },
});
globalStyle(`${s} .mono-header`, {
  background:
    "linear-gradient(180deg, rgba(26, 28, 33, 0.92), rgba(16, 17, 20, 0.94)), var(--mono-steel-band) center / cover no-repeat",
  color: foundryVars.silver,
  boxShadow: "0 12px 30px -16px rgba(0, 0, 0, 0.85)",
});
globalStyle(`${s} .mono-header::after`, {
  height: "2px",
  background:
    "linear-gradient(90deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.22) 28%, rgba(228,87,36,0.72) 52%, rgba(255,255,255,0.18) 76%, rgba(255,255,255,0.05) 100%)",
  boxShadow: "0 1px 8px rgba(228, 87, 36, 0.25)",
});
globalStyle(`${s} .mono-header .mono-brand`, { color: foundryVars.silver });
globalStyle(`${s} .mono-header nav a`, { color: foundryVars.silver2 });
globalStyle(`${s} .mono-header nav a:hover, ${s} .mono-header nav a[aria-current="page"]`, {
  color: "#ffffff",
});
globalStyle(
  `${s} .mono-header .mono-release, ${s} .mono-header .mono-family, ${s} .mono-header .mono-repository`,
  { color: foundryVars.silver3 },
);
globalStyle(`${s} .mono-header .mono-family:hover, ${s} .mono-header .mono-repository:hover`, {
  color: foundryVars.silver,
  background: "rgba(255, 255, 255, 0.08)",
});
globalStyle(`${s} .mono-header .mono-menu-button:hover`, {
  background: "rgba(255, 255, 255, 0.08)",
});
globalStyle(`${s} .mono-header .mono-header-start, ${s} .mono-action[data-primary]`, {
  color: "#16110e",
  background: "linear-gradient(180deg, #ff9659 0%, #e45724 58%, #be3c12 100%)",
  boxShadow:
    "inset 0 1px 0 rgba(255, 236, 214, 0.65), inset 0 -1px 0 rgba(90, 22, 4, 0.55), 0 1px 2px rgba(0, 0, 0, 0.55), 0 10px 26px -8px rgba(228, 87, 36, 0.65)",
  border: "1px solid rgba(255, 168, 118, 0.4)",
});
globalStyle(`${s} .mono-header .mono-header-start:hover, ${s} .mono-action[data-primary]:hover`, {
  color: "#110c09",
  background: "linear-gradient(180deg, #ffaa75 0%, #ef6530 58%, #c74115 100%)",
  boxShadow: "inset 0 1px 0 rgba(255, 242, 224, 0.8), 0 14px 32px -8px rgba(228, 87, 36, 0.82)",
});
globalStyle(`${s} .mono-action`, {
  color: foundryVars.silver,
  background: "linear-gradient(180deg, #282b31 0%, #1a1c21 100%)",
  boxShadow:
    "inset 0 1px 0 rgba(255, 255, 255, 0.14), inset 0 0 0 1px rgba(255, 255, 255, 0.12), 0 10px 24px -12px rgba(0, 0, 0, 0.85)",
});
globalStyle(`${s} .mono-action:hover`, {
  color: "#ffffff",
  background: "linear-gradient(180deg, #32363e 0%, #21242b 100%)",
});
globalStyle(`${s} .mono-action small`, { color: foundryVars.silver2 });
globalStyle(`${s} .mono-action[data-primary] small`, { color: "rgba(22, 17, 14, 0.78)" });
globalStyle(`${s} .mono-footer`, {
  background:
    "linear-gradient(180deg, #131519 0%, #0b0c0e 100%), var(--mono-cast-iron) center / cover no-repeat",
  borderTop: `1px solid ${foundryVars.seamStrong}`,
  color: foundryVars.silver2,
});
globalStyle(`${s} .mono-footer a`, { color: foundryVars.silver2 });
globalStyle(`${s} .mono-footer a:hover`, { color: foundryVars.enamelBright });

/* ---------- Monumental Hero banner & telemetry bar ---------- */
globalStyle(`${s} .mono-banner`, {
  background: foundryVars.ironDeep,
  minHeight: "min(100vw * 9 / 21, max(500px, 100svh - 165px))",
  borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
});
globalStyle(`${s} .mono-banner-photo`, { objectPosition: "64% 55%" });
globalStyle(`${s} .mono-banner::after`, {
  content: '""',
  position: "absolute",
  inset: 0,
  zIndex: 1,
  pointerEvents: "none",
  background: [
    "linear-gradient(90deg, rgba(11,12,14,0.92) 0%, rgba(11,12,14,0.78) 33%, rgba(11,12,14,0.22) 48%, transparent 62%)",
    "radial-gradient(ellipse 44% 66% at 73% 52%, rgba(228,87,36,0.14), transparent 72%)",
    "linear-gradient(180deg, rgba(11,12,14,0.35) 0%, transparent 20%, rgba(11,12,14,0.84) 100%)",
  ].join(", "),
});
globalStyle(`${s} .mono-banner-copy`, {
  maxWidth: "min(45%, 545px)",
  "@media": { "(max-width: 760px)": { maxWidth: "none" } },
});
globalStyle(`${s} .mono-banner .mono-folio`, { display: "none" });
globalStyle(`${s} .mono-banner h1`, {
  fontSize: "clamp(36px, 3.85vw, 58px)",
  lineHeight: 1.05,
  letterSpacing: "-0.026em",
  maxWidth: "17ch",
  textWrap: "balance",
  margin: "0 0 18px",
  color: "#fbf8f2",
  textShadow: "0 2px 24px rgba(0, 0, 0, 0.75), 0 1px 0 rgba(255, 255, 255, 0.14)",
});
globalStyle(`${s} .mono-banner-pitch`, {
  color: "rgba(242, 238, 230, 0.88)",
  textShadow: "0 2px 14px rgba(0, 0, 0, 0.75)",
  maxWidth: "46ch",
});
globalStyle(`${s} .mono-banner-pitch > p`, {
  margin: "0 0 18px",
  fontSize: "clamp(15.5px, 1.15vw, 17.5px)",
  lineHeight: 1.55,
  color: "rgba(242, 238, 230, 0.88)",
});
globalStyle(`${s} .mono-hero-after`, {
  width: "100%",
  maxWidth: "none",
  paddingInline: "max(5%, calc((100% - var(--mono-spread-width)) / 2))",
  paddingBlock: 0,
  background:
    "linear-gradient(180deg, rgba(31, 34, 40, 0.92), rgba(20, 22, 26, 0.96)), var(--mono-steel-plate) center / cover no-repeat",
  borderBottom: `1px solid ${foundryVars.seamStrong}`,
  boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 20px 44px -22px rgba(0, 0, 0, 0.9)",
});
globalStyle(`${s} .mono-hero-figures`, { gap: 0 });
globalStyle(`${s} .mono-hero-figures li`, {
  borderRight: `1px solid ${foundryVars.seam}`,
  "@media": {
    "(max-width: 760px)": {
      borderRight: "none",
      borderBottom: `1px solid ${foundryVars.seam}`,
    },
  },
});
globalStyle(`${s} .mono-hero-figures li:last-child`, { borderRight: "none" });
globalStyle(`${s} .mono-hero-figures a`, {
  padding: "26px clamp(18px, 2.2cqi, 30px) 24px",
  position: "relative",
});
globalStyle(`${s} .mono-hero-figures li:first-child a`, { paddingLeft: 0 });
globalStyle(`${s} .mono-hero-figures b`, {
  color: "#fbf8f2",
  fontSize: "clamp(30px, 3cqi, 44px)",
});
globalStyle(`${s} .mono-hero-figures li:first-child b`, { color: foundryVars.enamelBright });
globalStyle(`${s} .mono-hero-figures span`, { color: foundryVars.silver2, fontSize: "14px" });
globalStyle(`${s} .mono-hero-figures a:hover`, {
  background: "linear-gradient(180deg, rgba(228, 87, 36, 0.12), transparent)",
});
globalStyle(`${s} .mono-hero-figures a:hover b`, { color: foundryVars.enamelBright });

/* ---------- Chapters, photography & segmented controls ---------- */
globalStyle(`${s} section.mono-chapter`, {
  borderTop: `1px solid ${foundryVars.seam}`,
  position: "relative",
});
globalStyle(`${s} .mono-chapter[data-tone="steel"]`, {
  background: [
    "radial-gradient(ellipse 75% 45% at 80% 0%, rgba(228, 87, 36, 0.09), transparent 65%)",
    "linear-gradient(180deg, rgba(30, 33, 39, 0.92), rgba(22, 24, 29, 0.96))",
    "var(--mono-steel-plate) center / cover no-repeat",
  ].join(", "),
  borderTop: `1px solid ${foundryVars.seamStrong}`,
  borderBottom: `1px solid ${foundryVars.seamStrong}`,
  boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.1), inset 0 -1px 0 rgba(0, 0, 0, 0.65)",
});
globalStyle(`${s} .mono-chapter:has(.mono-questions)`, {
  background:
    "linear-gradient(180deg, #16181c 0%, #111214 100%), var(--mono-cast-iron) center / cover no-repeat",
});
globalStyle(
  `${s} .mono-chapter:not(:has(.mono-photo-intro)) .mono-chapter-head, ${s} .mono-chapter[data-align="end"]:not(:has(.mono-photo-intro)) .mono-chapter-head`,
  { display: "block", maxWidth: "920px", textAlign: "left", margin: "0 0 14px" },
);
globalStyle(`${s} .mono-chapter-head > .mono-folio`, { display: "none" });
globalStyle(`${s} .mono-chapter-head > h2`, {
  color: "#f8f4ec",
  fontSize: "clamp(28px, 2.8vw, 42px)",
  lineHeight: 1.12,
  letterSpacing: "-0.02em",
  textWrap: "balance",
  maxWidth: "34ch",
  margin: "0 0 12px",
});
globalStyle(`${s} .mono-chapter-head > .mono-lead`, {
  color: foundryVars.silver2,
  maxWidth: "64ch",
  paddingTop: 0,
});
globalStyle(`${s} .mono-chapter-head > .mono-lead p`, { margin: "0 0 10px" });
globalStyle(`${s} .mono-chapter-head > .mono-lead p:last-child`, { marginBottom: 0 });
globalStyle(`${s} .mono-spread h2, ${s} .mono-spread h3`, { color: "#f8f4ec" });
globalStyle(`${s} .mono-spread p`, { color: foundryVars.silver2 });
globalStyle(`${s} .mono-photograph`, {
  borderRadius: "5px",
  border: "1px solid rgba(255, 255, 255, 0.12)",
  boxShadow:
    "0 32px 68px -22px rgba(0, 0, 0, 0.92), 0 6px 18px -6px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(0, 0, 0, 0.6)",
});
globalStyle(`${s} .mono-interlude`, {
  borderTop: "1px solid rgba(255, 255, 255, 0.14)",
  borderBottom: "1px solid rgba(255, 255, 255, 0.14)",
  position: "relative",
  background: "#0a0b0d",
});
globalStyle(`${s} .mono-interlude::after`, {
  content: '""',
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  background:
    "linear-gradient(180deg, rgba(11,12,14,0.45) 0%, transparent 18%, transparent 82%, rgba(11,12,14,0.55) 100%)",
});
globalStyle(`${s} .mono-seg`, {
  background: "#0e1013",
  border: `1px solid ${foundryVars.seamStrong}`,
  borderRadius: "4px",
  padding: "3px",
  boxShadow: "inset 0 2px 5px rgba(0, 0, 0, 0.65)",
});
globalStyle(`${s} .mono-seg button`, {
  color: foundryVars.silver2,
  background: "transparent",
  borderRadius: "3px",
  fontWeight: 500,
});
globalStyle(`${s} .mono-seg button:hover`, { color: "#ffffff" });
globalStyle(
  `${s} .mono-seg button[aria-pressed="true"], ${s} .mono-seg button[aria-selected="true"]`,
  {
    background: "linear-gradient(180deg, #ff8b4c 0%, #e45724 65%, #c23e12 100%)",
    color: "#16110e",
    fontWeight: 600,
    boxShadow: "inset 0 1px 0 rgba(255, 236, 214, 0.65), 0 2px 8px rgba(228, 87, 36, 0.45)",
  },
);

export { foundrySurface, foundryVars, ghostButton };
