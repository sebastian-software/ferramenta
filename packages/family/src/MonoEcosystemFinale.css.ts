import { globalStyle, style } from "@vanilla-extract/css";

import { foundryVars } from "./foundry.css.ts";

/** Luminous warm-paper light-theme closing band for applications, sister engines & workshop. */
export const finale = style({
  vars: {
    "--mono-paper": "#f6f5f2",
    "--mono-sheet": "#ffffff",
    "--mono-ink": "#26231f",
    "--mono-ink-2": "#524e47",
    "--mono-ink-3": "#6c675f",
    "--mono-oxide": "#a83914",
    "--mono-oxide-2": "#c94619",
    "--mono-hair": "rgba(38, 35, 31, 0.14)",
    "--mono-hair-2": "rgba(38, 35, 31, 0.09)",
  },
  background: "linear-gradient(180deg, #f8f6f2 0%, #f1eee8 100%)",
  color: "#26231f",
  borderTop: `3px solid ${foundryVars.enamel}`,
});

globalStyle(`${finale} section.mono-chapter`, { borderTop: "none" });
globalStyle(`${finale} .mono-chapter-head > h2, ${finale} .mono-spread h3, ${finale} h3`, {
  color: "#1f1c18",
});
globalStyle(`${finale} .mono-chapter-head > .mono-lead, ${finale} .mono-spread p, ${finale} p`, {
  color: "#524e47",
});
globalStyle(`${finale} a`, {
  color: "#a83914",
  textDecorationColor: "rgba(168, 57, 20, 0.38)",
});
globalStyle(`${finale} a:hover`, {
  color: "#cf4618",
  textDecorationColor: "#cf4618",
});
globalStyle(`${finale} .mono-photograph`, {
  border: "1px solid rgba(38, 35, 31, 0.14)",
  boxShadow: "0 24px 50px -24px rgba(38, 35, 31, 0.42), 0 4px 12px -4px rgba(38, 35, 31, 0.12)",
});
globalStyle(`${finale} .mono-applications`, { marginTop: 0 });
globalStyle(`${finale} .mono-applications article`, {
  display: "flex",
  flexDirection: "column",
  background: "#ffffff",
  color: "#524e47",
  border: "1px solid rgba(38, 35, 31, 0.12)",
  borderRadius: "7px",
  padding: "24px 26px 26px",
  boxShadow: "0 14px 32px -22px rgba(38, 35, 31, 0.25)",
});
globalStyle(`${finale} .mono-application-logo`, {
  backgroundColor: "transparent",
  padding: 0,
  height: "44px",
  border: "none",
  borderRadius: 0,
  marginBottom: "16px",
});
globalStyle(`${finale} .mono-application h3`, { color: "#1f1c18" });
globalStyle(`${finale} .mono-application-runs`, { color: "#6c675f" });
globalStyle(`${finale} .mono-application > a`, {
  alignSelf: "flex-start",
  marginTop: "auto",
  padding: "9px 15px",
  borderRadius: "4px",
  background: "#f4f1eb",
  border: "1px solid rgba(38, 35, 31, 0.16)",
  color: "#1f1c18",
  font: "600 13.5px/1 var(--mono-sans)",
  textDecoration: "none",
  boxShadow: "none",
  transition: "background 0.15s ease, border-color 0.15s ease, color 0.15s ease",
});
globalStyle(`${finale} .mono-application > a:hover`, {
  background: "#e45724",
  borderColor: "#c84517",
  color: "#ffffff",
});
globalStyle(`${finale} .mono-workshop`, { margin: 0, maxWidth: "none", gap: "18px" });
globalStyle(`${finale} .mono-workshop a`, {
  background: "#ffffff",
  border: "1px solid rgba(38, 35, 31, 0.12)",
  borderRadius: "7px",
  padding: "24px 26px",
  color: "#524e47",
  boxShadow: "0 14px 32px -22px rgba(38, 35, 31, 0.25)",
  transition: "border-color 0.15s ease, transform 0.15s ease",
});
globalStyle(`${finale} .mono-workshop a:hover`, {
  transform: "translateY(-1px)",
  borderColor: "rgba(228, 87, 36, 0.55)",
  color: "#1f1c18",
});

export const block = style({
  marginTop: "clamp(44px, 5vw, 64px)",
  paddingTop: "clamp(28px, 3.5vw, 40px)",
  borderTop: "1px solid rgba(38, 35, 31, 0.12)",
});

export const blockHead = style({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  alignItems: "flex-end",
  gap: "12px 24px",
  marginBottom: "22px",
});

export const blockTitle = style({
  margin: "0 0 6px",
  font: "600 clamp(22px, 2.2vw, 28px)/1.2 var(--mono-serif)",
  color: "#1f1c18",
});

export const blockLead = style({
  margin: 0,
  font: "400 15.5px/1.5 var(--mono-sans)",
  color: "#57534c",
  maxWidth: "62ch",
});

export const allLink = style({ font: "600 14.5px/1.2 var(--mono-sans)", whiteSpace: "nowrap" });

export const sisterGrid = style({
  listStyle: "none",
  margin: 0,
  padding: 0,
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  gap: "12px",
  "@media": {
    "(max-width: 1080px)": { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
    "(max-width: 640px)": { gridTemplateColumns: "minmax(0, 1fr)" },
  },
});

export const sisterCard = style({
  display: "flex",
  flexDirection: "column",
  gap: "5px",
  height: "100%",
  padding: "15px 17px",
  borderRadius: "6px",
  background: "#ffffff",
  border: "1px solid rgba(38, 35, 31, 0.11)",
  textDecoration: "none",
  color: "#524e47",
  boxShadow: "0 10px 24px -20px rgba(38, 35, 31, 0.22)",
  transition: "border-color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease",
  ":hover": {
    transform: "translateY(-1px)",
    borderColor: "rgba(228, 87, 36, 0.55)",
    boxShadow: "0 14px 28px -18px rgba(38, 35, 31, 0.28)",
    color: "#26231f",
  },
});

export const sisterTop = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "8px",
});

export const sisterName = style({
  font: "600 16px/1.2 var(--mono-serif)",
  color: "#1f1c18",
  selectors: { [`${sisterCard}:hover &`]: { color: "#b73613" } },
});

export const sisterStatus = style({
  font: "500 11px/1 var(--mono-mono)",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  color: "#6c675f",
  background: "#f3f0ea",
  border: "1px solid rgba(38, 35, 31, 0.1)",
  padding: "3px 6px",
  borderRadius: "3px",
});

export const sisterJob = style({
  font: "400 13.5px/1.4 var(--mono-sans)",
  color: "#57534c",
});
