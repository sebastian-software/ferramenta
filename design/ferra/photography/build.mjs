/* eslint-disable security/detect-non-literal-fs-filename -- All paths come from the fixed repository master and output trees. */
// cspell:words cwebp
/** Run with Node and cwebp from the repository root. Masters stay out of the family package. */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const digest = (file) => createHash("sha256").update(readFileSync(file)).digest("hex");
const root = fileURLToPath(new URL("../../../", import.meta.url));
process.chdir(root);
for (const product of readdirSync("design/ferra/photography", { withFileTypes: true }).filter(
  (entry) => entry.isDirectory(),
)) {
  const source = `design/ferra/photography/${product.name}`;
  const output = `packages/family/photography/${product.name}`;
  mkdirSync(output, { recursive: true });
  for (const file of readdirSync(source).filter(
    (name) => name.startsWith("story-") && name.endsWith(".png"),
  )) {
    const master = `${source}/${file}`;
    const name = file.split("-").at(-1).slice(0, -4);
    for (const width of [960, 2160]) {
      const dest = `${output}/${name}-${width}.webp`;
      execFileSync("cwebp", [
        "-quiet",
        "-m",
        "6",
        "-q",
        "87",
        "-resize",
        String(width),
        String((width * 9) / 16),
        master,
        "-o",
        dest,
      ]);
      const provenance = {
        master,
        sourceSha256: digest(master),
        width,
        height: (width * 9) / 16,
        sha256: digest(dest),
        encoder: "cwebp -m 6 -q 87",
      };
      writeFileSync(`${dest}.json`, `${JSON.stringify(provenance, null, 2)}\n`);
    }
  }
}
