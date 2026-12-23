import { style, styleVariants } from "@vanilla-extract/css";

import { foundryVars } from "./foundry.css.ts";

export const wrap = style({
  margin: "clamp(24px, 3.5vw, 40px) 0 0",
});

export const stack = style({
  listStyle: "none",
  margin: 0,
  padding: 0,
  display: "grid",
  gap: "12px",
  position: "relative",
  "::before": {
    content: '""',
    position: "absolute",
    left: "27px",
    top: "24px",
    bottom: "24px",
    width: "2px",
    background:
      "linear-gradient(180deg, rgba(255,133,71,0.9) 0%, rgba(240,157,81,0.7) 34%, rgba(126,178,221,0.55) 68%, rgba(135,195,143,0.5) 100%)",
    pointerEvents: "none",
  },
  "@media": {
    "(max-width: 640px)": { "::before": { display: "none" } },
  },
});

export const tier = style({
  position: "relative",
  display: "grid",
  gridTemplateColumns: "56px minmax(0, 1fr)",
  alignItems: "stretch",
  gap: "16px",
  "@media": {
    "(max-width: 640px)": { gridTemplateColumns: "minmax(0, 1fr)", gap: "8px" },
  },
});

export const rail = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  zIndex: 1,
  "@media": { "(max-width: 640px)": { justifyContent: "flex-start" } },
});

const codeBase = style({
  display: "grid",
  placeItems: "center",
  width: "38px",
  height: "38px",
  borderRadius: "50%",
  font: "700 12.5px/1 var(--mono-mono)",
  background: "#14171d",
  border: `2px solid ${foundryVars.enamelBright}`,
  color: "#fbf8f2",
  boxShadow: "0 0 0 4px #111214",
});

export const codeTone = styleVariants({
  core: [
    codeBase,
    {
      background: "linear-gradient(180deg, #ff8b4c 0%, #e45724 70%)",
      borderColor: "#ffbe94",
      color: "#16110e",
    },
  ],
  standard: [codeBase, { borderColor: "#f09d51", color: "#ffd3a8" }],
  optional: [codeBase, { borderColor: "#7eb2dd", color: "#b7daf6" }],
  ecosystem: [codeBase, { borderColor: "#87c38f", color: "#bce5c2" }],
});

const bodyBase = style({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "16px 24px",
  padding: "20px 24px",
  borderRadius: "6px",
  background: "linear-gradient(180deg, #20232b 0%, #15171c 100%)",
  border: `1px solid ${foundryVars.seam}`,
  borderLeft: `3px solid ${foundryVars.enamelBright}`,
  boxShadow: foundryVars.plateShadow,
});

export const bodyTone = styleVariants({
  core: [
    bodyBase,
    {
      background:
        "radial-gradient(ellipse 45% 90% at 0% 50%, rgba(228, 87, 36, 0.16), transparent 70%), linear-gradient(180deg, #242122 0%, #161518 100%)",
      borderColor: "rgba(255, 133, 71, 0.34)",
      borderLeft: `4px solid ${foundryVars.enamelBright}`,
    },
  ],
  standard: [bodyBase, { borderLeftColor: "#f09d51" }],
  optional: [bodyBase, { borderLeftColor: "#7eb2dd" }],
  ecosystem: [bodyBase, { borderLeftColor: "#87c38f" }],
});

export const main = style({ flex: "1 1 360px", display: "grid", gap: "8px" });

export const role = style({
  font: "600 11px/1 var(--mono-mono)",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  color: foundryVars.silver3,
});

export const title = style({
  margin: 0,
  font: "600 21px/1.2 var(--mono-serif)",
  color: "#f8f4ec",
});

export const chips = style({
  listStyle: "none",
  margin: "2px 0 0",
  padding: 0,
  display: "flex",
  flexWrap: "wrap",
  gap: "6px 8px",
});

export const chip = style({
  font: "400 12.5px/1.3 var(--mono-sans)",
  color: foundryVars.silver2,
  background: "rgba(255, 255, 255, 0.05)",
  border: `1px solid ${foundryVars.seam}`,
  padding: "4px 10px",
  borderRadius: "3px",
});

export const score = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-end",
  gap: "6px",
  minWidth: "120px",
  "@media": { "(max-width: 760px)": { alignItems: "flex-start" } },
});

const metricBase = style({
  font: "600 28px/1 var(--mono-serif)",
  letterSpacing: "-0.02em",
  whiteSpace: "nowrap",
});

export const metricTone = styleVariants({
  core: [metricBase, { color: foundryVars.enamelBright }],
  standard: [metricBase, { color: "#f6b272" }],
  optional: [metricBase, { color: "#9ec9eb" }],
  ecosystem: [metricBase, { color: "#9dd4a5" }],
});

const pillBase = style({
  font: "600 11px/1 var(--mono-mono)",
  color: "#f8f4ec",
  background: "rgba(255, 255, 255, 0.07)",
  border: `1px solid ${foundryVars.seamStrong}`,
  padding: "4px 8px",
  borderRadius: "3px",
  whiteSpace: "nowrap",
});

export const pillTone = styleVariants({
  core: [
    pillBase,
    {
      color: "#ffbe94",
      background: "rgba(228, 87, 36, 0.16)",
      borderColor: "rgba(255, 133, 71, 0.35)",
    },
  ],
  standard: [
    pillBase,
    {
      color: "#ffbe94",
      background: "rgba(228, 87, 36, 0.16)",
      borderColor: "rgba(255, 133, 71, 0.35)",
    },
  ],
  optional: [pillBase],
  ecosystem: [pillBase],
});

export const footer = style({
  marginTop: "20px",
  padding: "18px 22px",
  borderRadius: "6px",
  background: "linear-gradient(180deg, #1a1d23 0%, #13151a 100%)",
  border: `1px solid ${foundryVars.seam}`,
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "16px",
});

export const footerText = style({
  margin: 0,
  font: "400 14.5px/1.5 var(--mono-sans)",
  color: foundryVars.silver2,
  maxWidth: "54ch",
});

export const footerBtns = style({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "14px",
});
