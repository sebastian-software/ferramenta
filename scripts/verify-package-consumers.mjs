/**
 * Proves the contract a consumer outside this repository actually gets, on both
 * routes into the package, in a scratch project that knows nothing about this
 * workspace:
 *
 * 1. **npm** — `pnpm pack`, then install the tarball.
 * 2. **Git** — `git archive HEAD`, then install the extracted directory. Those
 *    are exactly the tracked files codeload serves for a pinned commit, so this
 *    fails if `packages/family/dist` ever stops being committed (ADR-0007).
 *
 * Both then import the three entry points in a bare Node process and render
 * Monografie. What this cannot do is resolve `github:…#<sha>` for a commit that does
 * not exist yet; that install is checked by hand when a sibling moves its pin,
 * with the command in the package README.
 *
 *   node scripts/verify-package-consumers.mjs
 */
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const repository = fileURLToPath(new URL("..", import.meta.url));
const packageDirectory = join(repository, "packages", "family");

const run = (command, arguments_, cwd) =>
  execFileSync(command, arguments_, {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "inherit"],
  });

// The npm route checks the current working package; the Git route intentionally
// checks the exact tracked package at HEAD.
const REQUIRED_FILES = [
  "src/index.ts",
  "src/family.js",
  "src/family.d.ts",
  "src/monografie.ts",
  "src/foundry.css.ts",
  "markdown/ferromark/header.md",
  "markdown/ferromark/footer.md",
  "styles/monografie.css",
  "styles/monografie-docs.css",
  "styles/monografie-ardo.css",
  "styles/ferra-assets.css",
  "ferra/manifest.json",
  "photography/prompt.md",
  "src/photography/family.ts",
  "photography/ferramenta/opening-960.webp",
  "src/photography/ferromark.ts",
  "photography/ferromark/opening-960.webp",
  "src/photography/ferroni.ts",
  "photography/ferroni/opening-960.webp",
  "ferra/ferramenta/favicon.ico",
  "ferra/ferramenta/apple-touch-icon.png",
  "ferra/textures/steel-fine-strip.webp",
  "ferra/fonts/source-serif-4/source-serif-4-subhead-600.woff2",
  "ferra/brands/sebastian-software.svg",
  "ferra/brands/sebastian-consulting.svg",
  "icons/ardo.svg",
];

/** Packs the package into the scratch directory and returns its specifier. */
function packTarball(scratch) {
  run("pnpm", ["pack", "--pack-destination", scratch], packageDirectory);
  // eslint-disable-next-line security/detect-non-literal-fs-filename -- the path is this script's own mkdtemp scratch directory
  const tarball = readdirSync(scratch).find((entry) => entry.endsWith(".tgz"));
  if (tarball === undefined) throw new Error("pnpm pack produced no tarball");
  const shipped = run("tar", ["-tzf", join(scratch, tarball)]).split("\n");
  for (const file of REQUIRED_FILES) {
    if (!shipped.includes(`package/${file}`)) throw new Error(`the npm tarball is missing ${file}`);
  }
  return `file:./${tarball}`;
}

/** Extracts the tracked files at HEAD — what a git consumer downloads. */
function exportTrackedFiles(scratch) {
  const archive = join(scratch, "from-git.tar");
  run(
    "git",
    ["archive", "--format=tar", `--output=${archive}`, "HEAD", "packages/family"],
    repository,
  );
  const shipped = run("tar", ["-tf", archive]).split("\n");
  for (const file of REQUIRED_FILES) {
    if (!shipped.includes(`packages/family/${file}`)) {
      throw new Error(
        `Git carries no packages/family/${file} at HEAD — a git consumer would install a broken package`,
      );
    }
  }
  run("tar", ["-xf", archive, "-C", scratch]);
  return "file:./packages/family";
}

/**
 * Installs one route into a scratch project of its own and imports its entry
 * points.
 *
 * Each route gets a fresh directory. Sharing one meant the second install found
 * the first route's `pnpm-lock.yaml`, and installs are frozen by default in CI,
 * so it failed with ERR_PNPM_OUTDATED_LOCKFILE instead of checking anything.
 * Nothing here passes `--no-frozen-lockfile` either: a fresh project has no
 * lockfile to freeze, and the check should run under the same install rules CI
 * uses.
 */
function checkConsumer(label, prepare) {
  const scratch = mkdtempSync(join(tmpdir(), "family-consumer-"));
  try {
    const specifier = prepare(scratch);
    console.log(`\n${label}: installing ${specifier} in ${scratch}`);
    // eslint-disable-next-line security/detect-non-literal-fs-filename -- the path is this script's own mkdtemp scratch directory
    writeFileSync(
      join(scratch, "package.json"),
      `${JSON.stringify(
        {
          name: "family-consumer-check",
          private: true,
          type: "module",
          dependencies: {
            ardo: "^6.0.0",
            "ferramenta-family": specifier,
            react: "^19.2.7",
            "react-dom": "^19.2.7",
          },
          devDependencies: {
            "@vanilla-extract/vite-plugin": "^5.2.6",
            vite: "^8.0.0",
          },
        },
        null,
        2,
      )}\n`,
    );
    // Ardo brings esbuild, whose install script the check does not need; pnpm
    // would otherwise stop on the skipped build.
    run("pnpm", ["install", "--ignore-workspace", "--config.strict-dep-builds=false"], scratch);
    copyFileSync(new URL("consumer-check.mjs", import.meta.url), join(scratch, "check.mjs"));
    process.stdout.write(run("node", ["check.mjs"], scratch));
  } finally {
    rmSync(scratch, { force: true, recursive: true });
  }
}

checkConsumer("npm route (packed tarball)", packTarball);
checkConsumer("git route (tracked files at HEAD)", exportTrackedFiles);
console.log("\nboth consumer routes passed");
