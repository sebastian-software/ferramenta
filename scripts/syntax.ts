import { highlightCode } from "ardo/vite";
import { foundryTheme, paperTheme } from "ferramenta-family/syntax";
import { readFile } from "node:fs/promises";

const samples = {
  missing: ["javascript", "/* Set the page size *\nlet size = 24;"],
  closed: ["javascript", "/* Set the page size */\nlet size = 24;"],
  convert: ["javascript", 'convert("3 ft", "m")'],
  parse: ["javascript", 'parse("12 km/h")'],
  length: ["javascript", 'convert("3 ft 4 in", "m")'],
  speed: ["javascript", 'convert("12 km/h", "m/s")'],
  long: ["javascript", 'convert("a deliberately long fictional quantity of 3 ft 4 in", "m")'],
  input: ["rust", 'let q = ferrometro::parse("12 km/h")?;\nlet v = q.to("m/s")?;'],
  output: ["rust", 'Quantity { value: 3.333, unit: "m/s" }'],
  config: [
    "toml",
    '[convert]\nexact = true\nprecision = 6\n\n[units]\nextra = ["furlong", "fortnight"]',
  ],
} as const;

export type Examples = Record<keyof typeof samples, string>;

/** The family homepage wears the dark Foundry Edition; every other sample stands on paper. */
const foundrySamples = new Set(["missing", "closed"]);

async function tokens(language: string, source: string, theme = paperTheme) {
  const rendered = await highlightCode(source, language, { theme });
  const html = rendered.split("<code>").at(1)?.split("</code>").at(0);
  if (!html?.includes('style="color:'))
    throw new Error(`Missing syntax highlighting for ${language}`);
  return html;
}

async function sampleTokens(name: string, language: string, source: string) {
  const html = await tokens(language, source, foundrySamples.has(name) ? foundryTheme : paperTheme);
  // Mark the single edit after tokenizing the complete two-line example.
  return name === "closed" ? html.replace("*/", "*<mark>/</mark>") : html;
}

// Keep Ferriki and its grammars in the build. Vite watches imported source files.
export const syntax = {
  name: "ferramenta:syntax",
  enforce: "pre" as const,
  resolveId(id: string) {
    if (id === "virtual:examples") return "\0virtual:examples";
  },
  async load(id: string) {
    if (id === "\0virtual:examples") {
      const entries = await Promise.all(
        Object.entries(samples).map(async ([name, [language, source]]) => [
          name,
          await sampleTokens(name, language, source),
        ]),
      );
      return `export default ${JSON.stringify(Object.fromEntries(entries))};`;
    }
    if (
      !/\/app\/kit\/[\w/]+\.tsx(?:\.txt)?\?syntax$/.test(id) &&
      !id.endsWith("/photography/prompt.md?raw&syntax")
    )
      return;
    const path = id.slice(0, id.indexOf("?"));
    const grammar = !path.endsWith(".md") ? "tsx" : "markdown";
    // eslint-disable-next-line security/detect-non-literal-fs-filename -- Only the kit sources and the family prompt above.
    const file = await readFile(path, "utf8");
    return `export default ${JSON.stringify(await tokens(grammar, file))};`;
  },
};
