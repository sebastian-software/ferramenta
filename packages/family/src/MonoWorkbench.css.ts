import { style } from "@vanilla-extract/css";

import { foundryVars } from "./foundry.css.ts";

export const workbench = style({
  margin: "clamp(32px, 4.5vw, 52px) 0 clamp(36px, 5vw, 56px)",
  background: "linear-gradient(180deg, #1a1d24 0%, #121419 100%)",
  borderRadius: "8px",
  border: `1px solid ${foundryVars.seamStrong}`,
  boxShadow: foundryVars.plateShadow,
  overflow: "hidden",
});

export const tabs = style({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(180px, 100%), 1fr))",
  background: "#0f1115",
  borderBottom: `1px solid ${foundryVars.seamStrong}`,
});

export const tab = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "4px",
  padding: "18px 18px 16px",
  border: "none",
  borderRight: `1px solid ${foundryVars.seam}`,
  borderBottom: "2px solid transparent",
  background: "transparent",
  cursor: "pointer",
  textAlign: "left",
  color: foundryVars.silver2,
  transition: "background 0.16s ease, color 0.16s ease, border-color 0.16s ease",
  ":last-child": { borderRight: "none" },
  ":hover": { background: "rgba(255, 255, 255, 0.04)", color: "#ffffff" },
  selectors: {
    '&[aria-selected="true"]': {
      background:
        "linear-gradient(180deg, rgba(228, 87, 36, 0.14) 0%, rgba(26, 29, 36, 0.95) 100%)",
      borderBottomColor: foundryVars.enamelBright,
      color: "#ffffff",
    },
  },
  "@media": {
    "(max-width: 640px)": { borderRight: "none", borderBottom: `1px solid ${foundryVars.seam}` },
  },
});

export const tabTitle = style({ font: "600 15px/1.2 var(--mono-sans)" });

export const tabMeta = style({
  font: "500 11.5px/1 var(--mono-mono)",
  color: foundryVars.silver3,
  selectors: {
    [`${tab}[aria-selected="true"] &`]: { color: foundryVars.enamelBright },
  },
});

export const body = style({ padding: "clamp(22px, 3vw, 34px)" });

export const subBar = style({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "10px 18px",
  paddingBottom: "14px",
  borderBottom: `1px solid ${foundryVars.seam}`,
});

export const subPills = style({ display: "flex", flexWrap: "wrap", gap: "4px 6px" });

export const subPill = style({
  padding: "6px 12px",
  borderRadius: "999px",
  border: "1px solid transparent",
  background: "transparent",
  font: "500 13px/1.2 var(--mono-sans)",
  color: foundryVars.silver2,
  cursor: "pointer",
  transition: "color 0.14s ease, background 0.14s ease, border-color 0.14s ease",
  ":hover": { color: "#ffffff", background: "rgba(255, 255, 255, 0.05)" },
  selectors: {
    '&[aria-pressed="true"]': {
      color: "#ffb180",
      background: "rgba(228, 87, 36, 0.16)",
      borderColor: "rgba(255, 133, 71, 0.45)",
    },
  },
});

export const subLink = style({ font: "500 13px/1.2 var(--mono-sans)", whiteSpace: "nowrap" });

export const stageWrap = style({
  display: "grid",
  gap: "12px",
  selectors: { "&[hidden]": { display: "none" } },
});

export const stage = style({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) auto minmax(0, 1fr)",
  alignItems: "stretch",
  gap: "16px",
  "@media": { "(max-width: 960px)": { gridTemplateColumns: "minmax(0, 1fr)" } },
});

export const pane = style({
  display: "flex",
  flexDirection: "column",
  background: "linear-gradient(180deg, #161920 0%, #101217 100%)",
  border: "1px solid rgba(255, 255, 255, 0.12)",
  borderRadius: "7px",
  overflow: "hidden",
  boxShadow: foundryVars.plateShadow,
});

export const paneHead = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "10px",
  padding: "10px 16px",
  background: "linear-gradient(180deg, #242831 0%, #1b1e25 100%)",
  borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
  font: "600 12px/1.3 var(--mono-sans)",
  color: "#f3eee5",
});

export const paneMeta = style({
  font: "500 11.5px/1.2 var(--mono-mono)",
  color: foundryVars.enamelBright,
  background: "rgba(11, 12, 15, 0.55)",
  border: "1px solid rgba(255, 255, 255, 0.09)",
  padding: "3px 7px",
  borderRadius: "3px",
});

export const arrow = style({
  alignSelf: "center",
  display: "grid",
  placeItems: "center",
  width: "34px",
  height: "34px",
  borderRadius: "50%",
  background: "linear-gradient(180deg, #ff9659 0%, #e45724 70%)",
  color: "#16110e",
  font: "700 16px/1 var(--mono-sans)",
  boxShadow: "0 8px 20px -6px rgba(228, 87, 36, 0.65)",
  "@media": {
    "(max-width: 960px)": { justifySelf: "center", transform: "rotate(90deg)" },
  },
});

export const stageBody = style({ flex: "1 1 auto", padding: "18px 20px" });

export const note = style({
  margin: 0,
  padding: 0,
  font: "400 13.5px/1.5 var(--mono-sans)",
  color: foundryVars.silver3,
});
