import { globalStyle } from "@vanilla-extract/css";

import { foundryFamily } from "./foundry-family.css.ts";
import { foundryVars } from "./foundry.css.ts";

const s = foundryFamily;

/* Foundry dark-mode styling for shared Monografie asides, tables, questions,
   install bench, and obsidian sheets/cards. */

globalStyle(`${s} .mono-asides`, { paddingTop: "12px" });
globalStyle(`${s} .mono-aside`, {
  background: "linear-gradient(180deg, rgba(31, 34, 40, 0.76), rgba(21, 23, 27, 0.9))",
  padding: "22px 24px",
  borderRadius: "5px",
  boxShadow: foundryVars.plateShadow,
  color: foundryVars.silver2,
});
globalStyle(`${s} .mono-aside::before`, {
  background: `linear-gradient(90deg, ${foundryVars.enamel}, ${foundryVars.enamelBright})`,
  width: "36px",
});
globalStyle(`${s} .mono-aside h3`, { color: "#f6f1e8" });
globalStyle(`${s} .mono-table, ${s} .mono-coverage`, { color: foundryVars.silver });
globalStyle(`${s} .mono-table th, ${s} .mono-coverage th`, {
  color: "#f6f1e8",
  borderColor: foundryVars.seamStrong,
});
globalStyle(`${s} .mono-table td, ${s} .mono-coverage td`, {
  color: foundryVars.silver2,
  borderColor: foundryVars.seam,
});
globalStyle(`${s} .mono-coverage [data-own="true"] th, ${s} .mono-coverage [data-own="true"] td`, {
  color: "#ffffff",
  background: "rgba(228, 87, 36, 0.12)",
});
globalStyle(`${s} .mono-coverage [data-own="true"] .mono-score i`, {
  background: `linear-gradient(90deg, ${foundryVars.enamelDeep}, ${foundryVars.enamelBright})`,
  boxShadow: "0 0 10px rgba(228, 87, 36, 0.55)",
});
globalStyle(`${s} .mono-score span`, { background: "rgba(255, 255, 255, 0.1)" });
globalStyle(`${s} .mono-score i`, { background: "#6c727e" });
globalStyle(`${s} .mono-coverage small, ${s} .mono-caption, ${s} .mono-credit`, {
  color: foundryVars.silver3,
});
globalStyle(`${s} .mono-questions`, { borderBottomColor: foundryVars.seamStrong });
globalStyle(`${s} .mono-questions details`, { borderTopColor: foundryVars.seam });
globalStyle(`${s} .mono-questions summary`, { color: "#f6f1e8" });
globalStyle(`${s} .mono-questions summary::after`, { color: foundryVars.enamelBright });
globalStyle(`${s} .mono-questions details > div`, { color: foundryVars.silver2 });

/* Compact Cast-Iron Install Bench */
globalStyle(`${s} .mono-bench`, {
  background: [
    "radial-gradient(ellipse 65% 75% at 15% 0%, rgba(228, 87, 36, 0.14), transparent 65%)",
    "linear-gradient(180deg, rgba(32, 35, 41, 0.94), rgba(18, 20, 24, 0.98))",
    "var(--mono-cast-iron) center / cover no-repeat",
  ].join(", "),
  boxShadow: foundryVars.plateShadow,
  border: `1px solid ${foundryVars.seamStrong}`,
});
globalStyle(`${s} .mono-bench .mono-command`, {
  background: "#0d0e11",
  color: "#f6f1e8",
  border: "1px solid rgba(255, 255, 255, 0.14)",
  borderRadius: "5px",
  padding: "14px 18px",
  gap: "12px 20px",
  marginTop: "12px",
  boxShadow: "inset 0 2px 10px rgba(0, 0, 0, 0.75), 0 12px 30px -14px rgba(0, 0, 0, 0.85)",
});
globalStyle(`${s} .mono-bench .mono-command code`, {
  font: "500 clamp(14.5px, 1.25vw, 17px)/1.4 var(--mono-mono)",
  color: "#ff9c66",
  background: "transparent",
  border: "none",
  padding: 0,
});
globalStyle(`${s} .mono-bench .mono-command button`, {
  background: "linear-gradient(180deg, #ff9659 0%, #e45724 60%, #be3c12 100%)",
  color: "#16110e",
  font: "600 14px/1 var(--mono-sans)",
  padding: "10px 16px",
  borderRadius: "4px",
  boxShadow: "inset 0 1px 0 rgba(255, 236, 214, 0.6), 0 6px 18px -6px rgba(228, 87, 36, 0.65)",
});
globalStyle(`${s} .mono-bench .mono-command button:hover`, {
  background: "linear-gradient(180deg, #ffaa75 0%, #ef6530 60%, #c74115 100%)",
});
globalStyle(`${s} .mono-bench .mono-command [role="status"]`, {
  font: "500 13.5px/1 var(--mono-sans)",
  color: "#a6ebc8",
});
globalStyle(
  `${s} .mono-bench .mono-install-note, ${s} .mono-bench > p, ${s} .mono-bench > .mono-caption`,
  { color: foundryVars.silver2, fontSize: "14px" },
);

/* Forged Obsidian Sheets & Cards */
globalStyle(`${s} .mono-facing`, { margin: "36px 0 16px" });
globalStyle(`${s} .mono-sheet`, {
  padding: 0,
  overflow: "hidden",
  background: "linear-gradient(180deg, #171a20 0%, #121419 100%)",
  color: foundryVars.silver,
  borderRadius: "7px",
  border: "1px solid rgba(255, 255, 255, 0.12)",
  boxShadow: foundryVars.plateShadow,
});
globalStyle(`${s} .mono-sheet-head`, {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "14px",
  margin: 0,
  padding: "12px 20px",
  background: "linear-gradient(180deg, #242831 0%, #1b1e25 100%)",
  borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
  font: "600 12.5px/1.3 var(--mono-sans)",
  letterSpacing: "0.02em",
  color: "#f3eee5",
});
globalStyle(`${s} .mono-sheet-head span:last-child`, {
  font: "500 12px/1.3 var(--mono-mono)",
  color: foundryVars.enamelBright,
  background: "rgba(11, 12, 15, 0.55)",
  border: "1px solid rgba(255, 255, 255, 0.09)",
  padding: "3px 8px",
  borderRadius: "3px",
});
globalStyle(`${s} .mono-sheet > :not(.mono-sheet-head)`, { padding: "22px 24px 24px" });
globalStyle(`${s} .mono-flow`, {
  background: "linear-gradient(180deg, #ff9659 0%, #e45724 70%)",
  boxShadow: "0 8px 22px -6px rgba(228, 87, 36, 0.65)",
});
globalStyle(`${s} .mono-card`, {
  background: "linear-gradient(180deg, #1a1d24 0%, #13151a 100%)",
  color: foundryVars.silver,
  borderRadius: "7px",
  border: "1px solid rgba(255, 255, 255, 0.11)",
  boxShadow: foundryVars.plateShadow,
  padding: "20px 22px 22px",
});
globalStyle(`${s} .mono-card h3`, { color: "#f8f4ec", fontSize: "16px" });
globalStyle(`${s} .mono-card-api`, {
  color: foundryVars.enamelBright,
  fontSize: "12px",
  marginBottom: "14px",
  paddingBottom: "12px",
  borderBottom: `1px solid ${foundryVars.seam}`,
});
globalStyle(`${s} .mono-card pre`, {
  background: "#0d0f13",
  border: "1px solid rgba(255, 255, 255, 0.08)",
  borderRadius: "5px",
  padding: "14px 16px",
  color: "#ebe6dc",
  fontSize: "13px",
  lineHeight: 1.65,
});
globalStyle(`${s} .mono-card pre code`, {
  background: "transparent",
  border: "none",
  padding: 0,
  color: "inherit",
});
globalStyle(`${s} .mono-card-verdict`, {
  color: foundryVars.silver2,
  borderTop: `1px solid ${foundryVars.seam}`,
  paddingTop: "12px",
  marginTop: "14px",
});

export const foundrySurfaces = foundryFamily;
