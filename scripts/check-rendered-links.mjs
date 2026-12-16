import { readFile } from "node:fs/promises";

import { inspectRenderedPage } from "./lib/rendered-page.mjs";

const output = new URL("../build/client/index.html", import.meta.url);
// eslint-disable-next-line security/detect-non-literal-fs-filename -- a fixed path inside this repository
const html = await readFile(output, "utf8");
const report = inspectRenderedPage(html);

// Include collapsed kit disclosures, which are easy to miss in a visual review.
for (const route of ["", "kit/", "kit/docs/", "kit/components/", "kit/product/"]) {
  // eslint-disable-next-line security/detect-non-literal-fs-filename -- Fixed routes of the built site.
  const page = await readFile(new URL(`${route}index.html`, output), "utf8");
  for (const [block] of page.matchAll(/<pre\b[^>]*>[\s\S]*?<\/pre>/gu)) {
    if (block.includes("data-quantity=") || /<code>\d+ \w+ → \w+<\/code>/u.test(block)) continue;
    if (!/<span [^>]*(?:color:|--shiki-light:)/u.test(block))
      throw new Error(`Missing Ferriki tokens on /${route}: ${block.slice(0, 100)}`);
  }
}

if (report.missingFragments.length > 0) {
  throw new Error(
    `Rendered page links to missing fragment IDs: ${report.missingFragments.join(", ")}`,
  );
}
if (!report.hasCanonical) {
  throw new Error(`Rendered page is missing its canonical link to https://ferramenta.dev/`);
}

console.log(
  `Rendered page check passed: ${report.fragmentCount} fragment links and canonical URL.`,
);
