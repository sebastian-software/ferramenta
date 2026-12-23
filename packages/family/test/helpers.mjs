/** Shared by the package's test files: load source entries through Vite + Vanilla Extract. */
import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

const packageRoot = fileURLToPath(new URL("..", import.meta.url));
const server = await createServer({
  configFile: false,
  root: packageRoot,
  plugins: [vanillaExtractPlugin({ identifiers: "short" })],
  server: { middlewareMode: true, hmr: false, ws: false },
  oxc: { jsx: { runtime: "automatic" } },
});

/** Root and Monografie source entries loaded the way Ardo/Vite compiles them. */
export const kit = await server.ssrLoadModule("/src/index.ts");
export const mono = await server.ssrLoadModule("/src/monografie.ts");
const { moduleGraph, pluginContainer } = server.environments.ssr;
const extracted = [...moduleGraph.idToModuleMap.keys()].filter((id) => id.endsWith(".vanilla.css"));
const sheets = await Promise.all(extracted.map(async (id) => pluginContainer.load(id)));
/** The CSS Vanilla Extract generates for the loaded entries, class names as rendered. */
export const extractedCss = sheets
  .map((sheet) => (typeof sheet === "string" ? sheet : (sheet?.code ?? "")))
  .join("\n");
await server.close();

/** Renders a component to static markup, the way a prerendering sibling does. */
export const render = (component, props) => renderToStaticMarkup(createElement(component, props));

/** A member by name; the test fails if the registry has none. */
export function member(name) {
  const tool = kit.family.find((candidate) => candidate.name === name);
  assert.ok(tool, `the registry has no member named ${name}`);
  return tool;
}

/** Asserts that every piece occurs in `html`, each after the one before it. */
export function assertInOrder(html, pieces, message) {
  let from = 0;
  for (const piece of pieces) {
    const at = html.indexOf(piece, from);
    assert.notEqual(at, -1, `${message} (missing or out of order: ${piece})`);
    from = at + piece.length;
  }
}

/** Splits a selector list at its top-level commas, not those inside :is() or :where(). */
export function selectorsOf(list) {
  const parts = [];
  let depth = 0;
  let current = "";
  for (const character of list) {
    if (character === "(") depth += 1;
    if (character === ")") depth -= 1;
    if (character === "," && depth === 0) {
      parts.push(current.trim());
      current = "";
    } else current += character;
  }
  return [...parts, current.trim()];
}

/** Every selector of a stylesheet, comments removed, at-rules skipped. */
export function selectorsIn(sheet) {
  const body = sheet.replaceAll(/\/\*[\s\S]*?\*\//gu, "");
  // Each block opens after the selectors that follow the previous rule's end.
  return body
    .split("{")
    .slice(0, -1)
    .map((before) => before.slice(Math.max(before.lastIndexOf("}"), before.lastIndexOf(";")) + 1))
    .filter((selectors) => !selectors.trim().startsWith("@"))
    .flatMap((selectors) => selectorsOf(selectors))
    .filter((selector) => selector !== "");
}

/** The declarations of the first extracted rule whose selector list is exactly `selector`. */
export function extractedRule(selector) {
  const rule = extractedCss
    .split("}")
    .map((block) => block.split("{"))
    .find(([selectors]) => selectors.trim() === selector);
  assert.ok(rule, `the extracted CSS has no rule for ${selector}`);
  return rule[1];
}
