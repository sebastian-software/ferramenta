/**
 * Runs inside the scratch project that `verify-package-consumers.mjs` builds:
 * verifies the registry loads directly in plain Node 24 (type-stripping),
 * verifies Monografie's raw `.tsx` + Vanilla Extract `.css.ts` entries compile
 * and render through Vite SSR, and checks that every asset named by the shipped
 * stylesheets is present in the package.
 */
import { family, familyTiers } from "ferramenta-family/registry";
import { existsSync, readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const render = (component, properties) =>
  renderToStaticMarkup(createElement(component, properties));

function expect(condition, message) {
  if (!condition) {
    console.error(`consumer check failed: ${message}`);
    process.exit(1);
  }
}

expect(Object.keys(familyTiers()).length === 2, "the registry entry is broken");
for (const specifier of [
  "ferramenta-family",
  "ferramenta-family/monografie",
  "ferramenta-family/ardo",
  "ferramenta-family/syntax",
]) {
  // eslint-disable-next-line security/detect-non-literal-fs-filename -- specifier is a fixed package export
  expect(existsSync(new URL(import.meta.resolve(specifier))), `${specifier} has no shipped file`);
}

// Verify Vite SSR + Vanilla Extract compiles and renders the raw .tsx/.css.ts package.
const [{ vanillaExtractPlugin }, { createServer }] = await Promise.all([
  import("@vanilla-extract/vite-plugin"),
  import("vite"),
]);
const server = await createServer({
  configFile: false,
  plugins: [vanillaExtractPlugin({ identifiers: "short" })],
  ssr: { noExternal: ["ferramenta-family"] },
  server: { middlewareMode: true, hmr: false, ws: false },
  oxc: { jsx: { runtime: "automatic" } },
});

try {
  const { MarkDefs, RegistryFacts } = await server.ssrLoadModule("ferramenta-family");
  const {
    foundrySurface,
    MonoEcosystemFinale,
    MonoEngineCatalog,
    MonoHeader,
    MonoReadingLayout,
    MonoReadingTable,
    MonoWorkshop,
  } = await server.ssrLoadModule("ferramenta-family/monografie");

  expect(
    typeof MarkDefs === "function" && typeof RegistryFacts === "function",
    "the root entry lost its sprite or its registry facts",
  );
  expect(typeof foundrySurface === "string" && foundrySurface.length > 0, "foundrySurface missing");
  expect(
    render(MonoHeader, { product: "ferroni", home: "/", links: [] }).includes(
      'class="mono-header"',
    ),
    "the Monografie header did not render",
  );
  const catalog = render(MonoEngineCatalog, {});
  for (const tool of familyTiers().engines) {
    expect(catalog.includes(`id="${tool.name}"`), `missing from the engine catalog: ${tool.name}`);
  }
  const workshop = render(MonoWorkshop, {});
  for (const name of ["Sebastian Software", "Sebastian Consulting"])
    expect(workshop.includes(name), `the workshop does not name ${name}`);
  const finale = render(MonoEcosystemFinale, { product: "ferromark", title: "Built in Mainz" });
  expect(finale.includes('data-filtered="ferromark"'), "MonoEcosystemFinale missing applications");
  const reading = render(MonoReadingLayout, {
    navigation: "Pages",
    children: createElement(MonoReadingTable, {}),
  });
  expect(reading.includes('class="mono-reading"'), "the Monografie reading layout did not render");
} finally {
  await server.close();
}

/** True when the installed package ships the file a stylesheet of its own names. */
function isShipped(file, stylesheet) {
  // eslint-disable-next-line security/detect-non-literal-fs-filename -- the path is the installed package's own stylesheet
  return existsSync(new URL(file, stylesheet));
}

for (const name of ["monografie.css", "monografie-docs.css", "monografie-ardo.css"]) {
  const url = new URL(import.meta.resolve(`ferramenta-family/${name}`));
  // eslint-disable-next-line security/detect-non-literal-fs-filename -- the path is the installed package's own exported stylesheet
  const css = readFileSync(url, "utf8");
  const sheets = [url];
  for (const [, imported] of css.matchAll(/@import url\("(\.\/[^"]+)"\)/gu))
    sheets.push(new URL(imported, url));
  for (const sheet of sheets) {
    // eslint-disable-next-line security/detect-non-literal-fs-filename -- a stylesheet inside the installed package
    const text = readFileSync(sheet, "utf8");
    for (const [, file] of text.matchAll(/url\("(\.\.\/[^"]+)"\)/gu)) {
      expect(isShipped(file, sheet), `${name} references an unshipped asset: ${file}`);
    }
  }
}
expect(
  isShipped(
    "../ferra/ferramenta/favicon.ico",
    new URL(import.meta.resolve("ferramenta-family/monografie.css")),
  ),
  "the family favicon is missing",
);
console.log(`rendered Monografie for ${family.length} family members and verified its stylesheets`);
