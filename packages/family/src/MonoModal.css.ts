import { style } from "@vanilla-extract/css";

import { foundryVars } from "./foundry.css.ts";

export const backdrop = style({
  position: "fixed",
  inset: 0,
  zIndex: 900,
  display: "grid",
  placeItems: "center",
  padding: "clamp(16px, 3vw, 32px)",
  background: "rgba(8, 9, 12, 0.82)",
  backdropFilter: "blur(8px)",
  selectors: {
    "&[hidden]": { display: "none" },
  },
});

export const panel = style({
  width: "min(920px, 100%)",
  maxHeight: "86vh",
  display: "flex",
  flexDirection: "column",
  background: "linear-gradient(180deg, #1d2027 0%, #13151a 100%)",
  border: "1px solid rgba(255, 255, 255, 0.16)",
  borderRadius: "8px",
  boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 36px 80px -16px rgba(0, 0, 0, 0.95)",
  overflow: "hidden",
});

export const head = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "16px",
  padding: "20px 24px 16px",
  background: "linear-gradient(180deg, #252932 0%, #1c1f27 100%)",
  borderBottom: `1px solid ${foundryVars.seamStrong}`,
});

export const heading = style({ minWidth: 0 });

export const title = style({
  margin: "0 0 4px",
  font: "600 22px/1.2 var(--mono-serif)",
  color: "#f8f4ec",
});

export const subtitle = style({
  margin: 0,
  font: "400 14px/1.45 var(--mono-sans)",
  color: foundryVars.silver2,
});

export const close = style({
  flexShrink: 0,
  whiteSpace: "nowrap",
  font: "600 12.5px/1 var(--mono-sans)",
  color: foundryVars.silver,
  background: "#14171d",
  border: `1px solid ${foundryVars.seamStrong}`,
  borderRadius: "4px",
  padding: "8px 13px",
  cursor: "pointer",
  ":hover": {
    background: foundryVars.enamel,
    borderColor: foundryVars.enamelBright,
    color: "#16110e",
  },
});

export const body = style({
  padding: "22px 24px 24px",
  overflowY: "auto",
  // The panel clips its overflow, so the focus ring stands inside the body.
  selectors: { "&&:focus-visible": { outlineOffset: "-3px" } },
});
