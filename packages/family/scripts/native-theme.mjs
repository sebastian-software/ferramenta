/**
 * Writes the mdtheme theme directories from the registry: `markdown/<name>/`
 * for every member and previous public name, with a `header.md` and a `footer.md` that a sibling's
 * `mdtheme.yaml` fetches from this repository ("Native Markdown theme" in the
 * README), and `markdown/ferramenta/` for the family site's own README, a
 * footer only, which this repository's `mdtheme.yaml` takes as a local theme.
 *
 *   pnpm theme:write   # node packages/family/scripts/native-theme.mjs --write
 *   pnpm theme:check   # …  --check: exits 1 on a stale or unexpected file
 */
/* eslint-disable security/detect-non-literal-fs-filename -- Paths use validated catalog IDs under the generated theme directory. */
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";

import { loadRegistry, nativeFrame } from "../lib/family-readme.mjs";

/** The family site's own directory; not a member, so it cannot collide with one. */
const HUB = "ferramenta";

const mode = process.argv[2];
if (!["--write", "--check"].includes(mode) || process.argv.length !== 3) {
  throw new Error("Usage: node packages/family/scripts/native-theme.mjs --write|--check");
}
const registry = await loadRegistry();
const root = new URL("../markdown/", import.meta.url);
const expected = new Set([HUB]);
for (const { name, previousName } of registry.family) {
  for (const id of [name, previousName]) {
    if (id === undefined) continue;
    if (!/^[a-z][a-z0-9-]*$/u.test(id) || expected.has(id)) {
      throw new Error(`Invalid or duplicate theme ID: ${id}`);
    }
    expected.add(id);
  }
}
const frames = [...expected].map((name) => [
  name,
  nativeFrame(registry, name === HUB ? null : name),
]);
if (mode === "--write") await mkdir(root, { recursive: true });

async function checkForUnexpectedFiles(directory, name, frame) {
  const expectedParts = new Set(Object.keys(frame).map((part) => `${part}.md`));
  for (const part of await readdir(directory)) {
    if (expectedParts.has(part)) continue;
    throw new Error(`Unexpected generated theme file: ${name}/${part}. Remove the stale file.`);
  }
}

for (const [name, frame] of frames) {
  const directory = new URL(`${name}/`, root);
  if (mode === "--write") await mkdir(directory, { recursive: true });
  else await checkForUnexpectedFiles(directory, name, frame);
  for (const [part, content] of Object.entries(frame)) {
    const file = new URL(`${part}.md`, directory);
    if (mode === "--write") await writeFile(file, content);
    else if ((await readFile(file, "utf8")) !== content) {
      throw new Error(`Stale theme: ${name}/${part}.md. Run pnpm theme:write.`);
    }
  }
}
for (const entry of await readdir(root, { withFileTypes: true })) {
  if (!entry.isDirectory() || expected.has(entry.name)) continue;
  throw new Error(
    `Unexpected generated theme: ${entry.name}. Review and remove obsolete output manually.`,
  );
}
console.log(`${frames.length} native themes ${mode === "--write" ? "written" : "verified"}.`);
