import { style } from "@vanilla-extract/css";

import { foundryVars, ghostButton } from "./foundry.css.ts";

export const deck = style({
  background: [
    "radial-gradient(ellipse 55% 45% at 18% 0%, rgba(228, 87, 36, 0.12), transparent 65%)",
    "linear-gradient(180deg, #1b1e23 0%, #121418 100%)",
  ].join(", "),
  borderRadius: "8px",
  padding: "clamp(22px, 3vw, 36px)",
  boxShadow: foundryVars.plateShadow,
  margin: "clamp(22px, 3vw, 36px) 0 0",
});

export const head = style({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "16px",
  marginBottom: "20px",
});

export const title = style({
  margin: "0 0 6px",
  font: "600 24px/1.2 var(--mono-serif)",
  color: "#f8f4ec",
});

export const desc = style({
  margin: 0,
  font: "400 14.5px/1.5 var(--mono-sans)",
  color: foundryVars.silver2,
  maxWidth: "62ch",
});

export const replay = style([ghostButton, { borderColor: "rgba(255, 133, 71, 0.45)" }]);

export const controls = style({
  display: "flex",
  flexWrap: "wrap",
  gap: "12px 20px",
  marginBottom: "24px",
  paddingBottom: "18px",
  borderBottom: `1px solid ${foundryVars.seam}`,
});

export const list = style({
  listStyle: "none",
  margin: "0 0 12px",
  padding: 0,
  display: "grid",
  gap: "13px",
});

export const row = style({
  display: "grid",
  gridTemplateColumns: "minmax(150px, 210px) minmax(0, 1fr) 76px",
  alignItems: "center",
  gap: "16px",
  "@media": {
    "(max-width: 640px)": {
      gridTemplateColumns: "minmax(0, 1fr) 70px",
      gap: "6px 12px",
    },
  },
});

export const meta = style({ display: "flex", flexDirection: "column", gap: "2px" });

export const name = style({
  font: "600 15px/1.2 var(--mono-sans)",
  color: foundryVars.silver,
});

export const nameOwn = style([name, { color: foundryVars.enamelBright }]);

export const sub = style({
  font: "400 12px/1.2 var(--mono-mono)",
  color: foundryVars.silver3,
});

export const track = style({
  position: "relative",
  height: "24px",
  background: "#0c0e11",
  borderRadius: "3px",
  boxShadow: "inset 0 2px 6px rgba(0, 0, 0, 0.85), inset 0 0 0 1px rgba(255, 255, 255, 0.08)",
  overflow: "hidden",
  "@media": {
    "(max-width: 640px)": { gridColumn: "1 / -1", order: 3 },
  },
});

export const fill = style({
  height: "100%",
  minWidth: "6px",
  background: "linear-gradient(180deg, #747b87 0%, #4e545e 100%)",
  borderRadius: "2px",
  boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.22)",
  transition: "width 600ms cubic-bezier(0.22, 1, 0.36, 1)",
  "@media": { "(prefers-reduced-motion: reduce)": { transition: "none" } },
});

export const fillOwn = style([
  fill,
  {
    background:
      "var(--mono-rust-band) 20% 50% / 420px auto no-repeat, linear-gradient(90deg, #b73613 0%, #e45724 55%, #ff8b4c 100%)",
    backgroundBlendMode: "soft-light, normal",
    boxShadow: "inset 0 1px 0 rgba(255, 236, 214, 0.65), 0 0 18px rgba(228, 87, 36, 0.55)",
  },
]);

export const val = style({
  font: "600 14px/1 var(--mono-mono)",
  color: foundryVars.silver,
  textAlign: "right",
});

export const valOwn = style([val, { color: foundryVars.enamelBright }]);

export const scale = style({
  display: "grid",
  gridTemplateColumns: "minmax(150px, 210px) minmax(0, 1fr) 76px",
  gap: "16px",
  marginBottom: "22px",
  "@media": { "(max-width: 640px)": { gridTemplateColumns: "minmax(0, 1fr)" } },
});

export const scaleSpacer = style({
  "@media": { "(max-width: 640px)": { display: "none" } },
});

export const ticks = style({
  display: "flex",
  justifyContent: "space-between",
  paddingTop: "8px",
  borderTop: `1px solid ${foundryVars.seam}`,
  font: "500 11.5px/1 var(--mono-mono)",
  color: foundryVars.silver3,
});

export const actions = style({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "14px",
  paddingTop: "18px",
  borderTop: `1px solid ${foundryVars.seam}`,
});

export const modalBtns = style({ display: "flex", flexWrap: "wrap", gap: "10px" });
