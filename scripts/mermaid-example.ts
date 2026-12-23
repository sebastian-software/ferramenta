import { render } from "@ferrigura/core";
import { highlightCode } from "ardo/vite";
import { foundryTheme, paperTheme } from "ferramenta-family/syntax";

async function highlighted(source: string, theme: typeof paperTheme) {
  const html = await highlightCode(source, "mermaid", { theme });
  if (!html.includes('<span style="color:')) {
    throw new Error("Ardo returned the homepage Mermaid example without syntax highlighting.");
  }
  return html;
}

/**
 * Pass only the rendered examples to the browser, all built from the same
 * source: `html` for the kit's paper, `foundry` for the dark homepage.
 */
export const mermaidExample = {
  name: "ferramenta:mermaid-example",
  enforce: "pre" as const,
  async transform(source: string, id: string) {
    if (!id.endsWith("/app/data/review.mmd")) return;

    const [html, foundryHtml] = await Promise.all([
      highlighted(source, paperTheme),
      highlighted(source, foundryTheme),
    ]);
    const svg = render(
      source,
      { themeVariables: { fontSize: "20px", mainBkg: "#22262d", nodeBorder: "#8c877d" } },
      { colorScheme: "dark", id: "review-diagram" },
    );
    return `export default ${JSON.stringify({ html, foundry: { html: foundryHtml, svg } })};`;
  },
};
