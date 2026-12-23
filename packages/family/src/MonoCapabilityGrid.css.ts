import { style } from "@vanilla-extract/css";

import { foundryVars } from "./foundry.css.ts";

export const wrap = style({
  margin: "clamp(22px, 3vw, 36px) 0 clamp(32px, 4vw, 48px)",
});

export const grid = style({
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  gap: "16px",
  "@media": {
    "(max-width: 1080px)": { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
    "(max-width: 640px)": { gridTemplateColumns: "minmax(0, 1fr)" },
  },
});

export const card = style({
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  padding: "22px 22px 20px",
  borderRadius: "6px",
  textDecoration: "none",
  background: "linear-gradient(180deg, #1f2229 0%, #15171c 100%)",
  border: `1px solid ${foundryVars.seam}`,
  borderTop: "2px solid rgba(255, 133, 71, 0.55)",
  boxShadow: foundryVars.plateShadow,
  transition: "transform 0.18s ease, border-color 0.18s ease, background 0.18s ease",
  ":hover": {
    transform: "translateY(-2px)",
    borderColor: "rgba(255, 133, 71, 0.55)",
    borderTopColor: foundryVars.enamelBright,
    background: "linear-gradient(180deg, #252932 0%, #181b21 100%)",
  },
  "@media": { "(prefers-reduced-motion: reduce)": { transition: "none" } },
});

export const tag = style({
  font: "600 11.5px/1 var(--mono-mono)",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  color: foundryVars.enamelBright,
});

export const title = style({
  margin: "2px 0 0",
  font: "600 19.5px/1.2 var(--mono-serif)",
  color: "#f8f4ec",
});

export const summary = style({
  margin: 0,
  font: "400 14px/1.55 var(--mono-sans)",
  color: foundryVars.silver2,
});

export const meta = style({
  marginTop: "auto",
  paddingTop: "12px",
  borderTop: `1px solid ${foundryVars.seam}`,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  font: "500 12px/1 var(--mono-mono)",
  color: foundryVars.silver3,
  selectors: {
    [`${card}:hover &`]: { color: foundryVars.enamelBright },
  },
});
