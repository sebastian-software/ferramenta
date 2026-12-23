import { style } from "@vanilla-extract/css";

import { foundryVars } from "./foundry.css.ts";

export const root = style({
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  width: "min(100%, 390px)",
  textShadow: "none",
});

export const tabs = style({
  display: "inline-flex",
  alignSelf: "flex-start",
  gap: "2px",
  padding: "2px",
  borderRadius: "4px",
  background: "rgba(13, 15, 19, 0.88)",
  border: "1px solid rgba(255, 255, 255, 0.12)",
});

export const tab = style({
  border: "none",
  borderRadius: "3px",
  padding: "4px 10px",
  background: "transparent",
  color: foundryVars.silver2,
  font: "600 11.5px/1 var(--mono-sans)",
  cursor: "pointer",
  transition: "background 0.14s ease, color 0.14s ease",
  ":hover": { color: "#ffffff" },
  selectors: {
    '&[aria-pressed="true"]': {
      background: "rgba(228, 87, 36, 0.24)",
      color: "#ffb180",
    },
  },
});

export const bar = style({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "7px 8px 7px 13px",
  borderRadius: "5px",
  background: "rgba(12, 14, 18, 0.92)",
  border: "1px solid rgba(255, 255, 255, 0.14)",
  boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 12px 26px -14px rgba(0, 0, 0, 0.9)",
});

export const prompt = style({
  font: "600 13px/1 var(--mono-mono)",
  color: foundryVars.silver3,
  flexShrink: 0,
  userSelect: "none",
});

export const code = style({
  flex: "1 1 auto",
  minWidth: 0,
  overflowX: "auto",
  scrollbarWidth: "thin",
  scrollbarColor: "rgba(255, 255, 255, 0.28) transparent",
  whiteSpace: "nowrap",
  font: "500 13.5px/1.3 var(--mono-mono)",
  color: "#f6efe4",
  background: "transparent",
  border: "none",
  padding: 0,
  userSelect: "all",
});

export const copy = style({
  flexShrink: 0,
  whiteSpace: "nowrap",
  border: "1px solid rgba(255, 255, 255, 0.14)",
  borderRadius: "3px",
  padding: "5px 10px",
  background: "linear-gradient(180deg, #2a2e36 0%, #1d2027 100%)",
  color: foundryVars.silver,
  font: "600 11.5px/1 var(--mono-sans)",
  cursor: "pointer",
  transition: "background 0.14s ease, border-color 0.14s ease, color 0.14s ease",
  ":hover": {
    background: "linear-gradient(180deg, #ff8b4c 0%, #e45724 70%)",
    borderColor: "#ffb180",
    color: "#16110e",
  },
});
