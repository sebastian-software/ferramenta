/**
 * Reviews the built site in a real browser: every page at every width, its
 * menus open, its keyboard order, and its motion. It writes the captures to
 * `.impeccable/review/` and exits 1 when a check fails.
 *
 *   pnpm build && CHROME=/path/to/chromium pnpm review
 *
 * Not part of CI: it needs a Chromium binary (Playwright's
 * chrome-headless-shell works). Run it before a design change is called done;
 * a still of one width proves nothing about the others.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { launchBrowser } from "./lib/browser.mjs";
import {
  barProblems,
  focused,
  landmarkProblems,
  readingTableProblems,
  scrollProblems,
  sidewaysScroll,
} from "./lib/review-checks.mjs";
import { serveStatic } from "./lib/static-server.mjs";

const chrome = process.env.CHROME;
if (!chrome) throw new Error("CHROME is required: the path to a Chromium binary");

const build = fileURLToPath(new URL("../build/client", import.meta.url));
const out = new URL("../.impeccable/review/", import.meta.url);

const KIT_DOCS = "/kit/docs/";
const PAGES = [
  { name: "home", path: "/" },
  { name: "kit", path: "/kit/" },
  { name: "kit-product", path: "/kit/product/" },
  { name: "kit-components", path: "/kit/components/" },
  { name: "kit-docs", path: KIT_DOCS },
];
/**
 * Phones from the narrowest still in use, a tablet, the first width with the
 * header's links in the bar, and desktops up to a wide one.
 */
const WIDTHS = [320, 360, 390, 768, 980, 1024, 1280, 1440, 1920];
/** The order a keyboard walks the home page's bar in. */
const HOME_TAB_ORDER = [
  "Skip to content",
  "Ferramenta",
  "Engines",
  "Applications",
  "Workshop",
  "Source code on GitHub",
];

const failures = [];
let checks = 0;

/** Records one check; a failed one is listed at the end and fails the run. */
function expect(condition, what) {
  checks += 1;
  if (!condition) failures.push(what);
}

/** A check from review-checks.mjs as the source the page runs. */
const call = (check, ...parameters) =>
  `(${check})(${parameters.map((parameter) => JSON.stringify(parameter)).join(", ")})`;

async function save(name, png) {
  // eslint-disable-next-line security/detect-non-literal-fs-filename -- a fixed directory inside this repository, names from the lists above
  await writeFile(new URL(`${name}.png`, out), png);
}

/** One page at one width: no layout problem, and a full-page capture. */
async function reviewLayout(page, { name, url, width }) {
  await page.viewport(width, 900);
  await page.open(url);
  expect(
    page.errors().length === 0,
    `${name} at ${width}px: browser errors: ${page.errors().join("; ")}`,
  );
  const scroll = await page.evaluate(call(sidewaysScroll));
  const groups = await Promise.all(
    [barProblems, readingTableProblems, scrollProblems, landmarkProblems].map((check) =>
      page.evaluate(call(check)),
    ),
  );
  const problems = groups.flat();
  expect(scroll === 0, `${name} at ${width}px: the page scrolls sideways by ${scroll}px`);
  expect(problems.length === 0, `${name} at ${width}px: ${problems.join("; ")}`);
  await save(`${name}-${width}`, await page.screenshot({ fullPage: true }));
  if (name === "home" && [390, 1024, 1440].includes(width))
    await save(`${name}-${width}-opening`, await page.screenshot());
}

/** Align with the spread or, on desktop documentation, the sidebar links. */
async function reviewHeaderAlignment(page, origin) {
  for (const [width, height] of [
    [390, 844],
    [1400, 720],
    [1400, 900],
    [1920, 1080],
  ]) {
    await page.viewport(width, height);
    await page.open(`${origin}/kit/product/`);
    const column = await page.evaluate(
      `document.querySelector(".mono-edition").getBoundingClientRect().left`,
    );
    const measure = `(() => {
      const bar = document.querySelector(".mono-header-in").getBoundingClientRect();
      const band = document.querySelector(".mono-header").getBoundingClientRect();
      const item = document.querySelector(".ardo-sidebar-nav a");
      return {left:bar.left, right:band.width-bar.right, full:band.width===document.documentElement.clientWidth, item:item?.getBoundingClientRect().left};
    })()`;
    const home = await page.evaluate(measure);
    expect(
      home.full && home.left === column && Math.abs(home.right - column) < 1,
      `Homepage at ${width} × ${height}: header misaligned`,
    );
    await page.open(origin + KIT_DOCS);
    const docs = await page.evaluate(measure);
    const inset = width >= 1024 ? docs.item : column;
    expect(
      docs.full && docs.left === inset && Math.abs(docs.right - inset) < 1,
      `Documentation at ${width} × ${height}: header misaligned`,
    );
  }
}

const BANNER_FRAME = `(() => {
  const box = (selector) => document.querySelector(selector).getBoundingClientRect();
  const [header, banner, photo, spread, copy, actions] = ['.mono-header', '.mono-banner',
    '.mono-banner-photo', '.mono-banner-in', '.mono-banner-copy', '.mono-banner-copy .mono-actions'].map(box);
  return { window: document.documentElement.clientWidth, header: header.bottom, banner: { top: banner.top, bottom: banner.bottom },
    photo: { left: photo.left, width: photo.width, height: photo.height, bottom: photo.bottom },
    spread: spread.width, copy: { top: copy.top, right: copy.right, bottom: copy.bottom }, actionsBottom: actions.bottom };
})()`;

/** On a phone the picture stands alone at 4:3 and the copy follows it on paper. */
function expectPhoneBanner(frame, label) {
  expect(
    Math.abs((frame.photo.width * 3) / 4 - frame.photo.height) < 1,
    `${label}: distorted phone picture`,
  );
  expect(frame.copy.top >= frame.photo.bottom, `${label}: phone copy must follow the picture`);
}

/** From 761px the copy lies on the banner's calm left half, its links above the fold. */
function expectWideBanner(frame, label, [width, height]) {
  expect(
    frame.copy.top >= frame.banner.top && frame.copy.bottom <= frame.banner.bottom,
    `${label}: copy must stay on the banner`,
  );
  expect(frame.copy.right <= width / 2, `${label}: copy must stay on the calm left side`);
  if (width >= 961) expect(frame.actionsBottom <= height, `${label}: opening links below the fold`);
  if (width === 1400) expect(frame.spread <= 1150, `${label}: desktop margins too narrow`);
  if (width === 1920) expect(frame.spread === 1400, `${label}: full spread unavailable`);
}

/** Resize the same page so the banner must respond without a reload. */
async function reviewSpread(page, origin) {
  await page.open(`${origin}/kit/product/`);
  let previous = 0;
  for (const size of [
    [390, 844],
    [844, 390],
    [1400, 720],
    [1400, 900],
    [1920, 1080],
  ]) {
    await page.viewport(...size);
    const frame = await page.evaluate(BANNER_FRAME);
    const label = `Opening at ${size.join(" × ")}`;
    expect(Math.abs(frame.banner.top - frame.header) < 1, `${label}: banner must meet the header`);
    expect(
      frame.photo.left === 0 && Math.abs(frame.photo.width - frame.window) < 1,
      `${label}: banner must span the window`,
    );
    expect(frame.photo.width >= previous, `${label}: banner did not expand with the window`);
    if (size[0] <= 760) expectPhoneBanner(frame, label);
    else expectWideBanner(frame, label, size);
    previous = frame.photo.width;
  }
}

async function reviewComponents(page, origin) {
  await page.viewport(390, 844);
  await page.open(`${origin}/kit/components/`);
  expect(
    await page.evaluate(
      `document.querySelector('.mono-banner-photo').closest('button, a') === null`,
    ),
    "The opening photograph should be static",
  );
  await page.evaluate(`document.querySelector('.mono-tool-picker button').click()`);
  expect(
    await page.evaluate(
      `document.querySelector('figure .mono-product-icon').dataset.product === document.querySelector('.mono-tool-picker button .mono-product-icon').dataset.product`,
    ),
    "Product preview did not change",
  );
  await page.evaluate(`document.querySelector('.mono-examples button:last-child').click()`);
  expect(
    await page.evaluate(
      `document.querySelector('.mono-examples [aria-live]').textContent.includes('mass')`,
    ),
    "Missing example for incompatible units",
  );
  await page.evaluate(
    `document.querySelectorAll('.mono-magazine details').forEach(item => {item.open = true})`,
  );
  expect((await page.evaluate(call(sidewaysScroll))) === 0, "Open MDX examples overflow the page");
}

async function reviewProduct(page, origin) {
  await page.viewport(320, 844);
  await page.open(`${origin}/kit/product/`);
  await page.evaluate(`document.querySelector('.mono-demo .mono-seg button:last-child').click()`);
  expect(
    await page.evaluate(`document.querySelector('.mono-demo code').textContent.includes('cups') &&
    document.querySelector('.mono-demo .mono-sheet:last-of-type').textContent.includes('Density')`),
    "Demo input and result disagree",
  );
  await page.evaluate(`document.querySelector('.mono-benchmark summary').click();
    document.querySelector('.mono-benchmark .mono-seg button:last-child').click()`);
  expect(
    await page.evaluate(`document.querySelector('.mono-benchmark table').textContent.includes('1.30×') &&
    document.querySelector('.mono-bars').textContent.includes('1.30×')`),
    "Benchmark chart and table disagree",
  );
  await page.evaluate(
    `document.querySelector('.mono-install .mono-seg button:last-child').click()`,
  );
  const copied = await page.evaluate(`(async () => {
    let command;
    Object.defineProperty(navigator, "clipboard", {configurable:true, value:{writeText:async text => {command=text}}});
    document.querySelector('.mono-command button').click();
    await new Promise(resolve=>requestAnimationFrame(resolve));
    return command;
  })()`);
  expect(copied === "npm install ferrometro", "Installer copied the wrong command");
  await page.evaluate(`document.querySelector('.mono-install .mono-seg button').click()`);
  expect(
    await page.evaluate(`!document.querySelector('.mono-command [role=status]').textContent`),
    "Installer retained stale feedback",
  );
  const fallback = await page.evaluate(`(async () => {
    Object.defineProperty(navigator, "clipboard", {value:undefined});
    document.querySelector('.mono-command button').click();
    await new Promise(resolve=>requestAnimationFrame(resolve));
    return document.querySelector('.mono-command [role=status]').textContent;
  })()`);
  expect(fallback.includes("manually"), "Missing instructions when clipboard is unavailable");
  expect(
    (await page.evaluate(call(sidewaysScroll))) === 0,
    "Product controls overflow at phone width",
  );
}

/** Each catalog entry has a matching preview and an accessible disclosure. */
async function reviewCatalog(page, origin) {
  await page.viewport(1024, 900);
  await page.open(`${origin}/`);
  const products = await page.evaluate(
    `Array.from(document.querySelectorAll('.mono-catalog-entry'), item => item.id)`,
  );
  expect(products.length > 0, "Empty catalog");
  const previews = new Set([
    await page.evaluate("document.querySelector('.mono-banner-photo').currentSrc"),
  ]);
  for (const product of products) {
    const id = JSON.stringify(product);
    await page.evaluate(
      `document.querySelector('.mono-tool-picker [data-product="' + ${id} + '"]').closest('button').click()`,
    );
    const preview = await page.evaluate(`(async () => {
      const banner = document.querySelector('.mono-banner');
      const image = banner.querySelector('.mono-banner-photo');
      await image.decode();
      return {product: banner.dataset.product, src: image.currentSrc, alt: image.alt};
    })()`);
    expect(
      preview.product === product && preview.alt && preview.src,
      `Missing preview for ${product}`,
    );
    expect(!previews.has(preview.src), `Duplicate photograph for ${product}`);
    previews.add(preview.src);
    const entry = await page.evaluate(`(() => {
      const row = document.getElementById(${id});
      row.querySelector('summary').click();
      return row.open && !!row.querySelector('.mono-engine-facts') && !!row.querySelector('a.mono-action');
    })()`);
    expect(entry, `Incomplete catalog entry for ${product}`);
  }
}

/** On a phone the header's links fold into a menu that opens, fits and closes on Escape. */
async function reviewHomeMenu(page, origin) {
  await page.viewport(390, 900);
  await page.open(`${origin}/`);
  await page.evaluate(`document.querySelector('.mono-menu-button').click()`);
  const open = await page.evaluate(
    `(() => { const menu = document.querySelector('.mono-menu'); const box = menu.getBoundingClientRect(); return { open: document.querySelector('.mono-menu-button').getAttribute('aria-expanded') === 'true' && getComputedStyle(menu).display !== 'none', inside: box.left >= 0 && box.right <= innerWidth }; })()`,
  );
  expect(open.open, "home menu at 390px: it does not open");
  expect(open.inside, "home menu at 390px: the open menu leaves the viewport");
  await save("home-390-menu-open", await page.screenshot());
  await page.press("Escape");
  const closed = await page.evaluate(
    `document.querySelector('.mono-menu-button').getAttribute('aria-expanded') === 'false' && document.activeElement.matches('.mono-menu-button')`,
  );
  expect(closed, "home menu: Escape closes it and returns focus to the button");
}

const ARDO_MENU = ".mono-header-actions > button[aria-expanded]:not([aria-keyshortcuts])";

/** On a phone Ardo's menu carries the docs navigation (the Monografie menu button steps aside) and opens inside the viewport. */
async function reviewMonoDocsMenu(page, origin) {
  await page.viewport(390, 900);
  await page.open(origin + KIT_DOCS);
  const buttons = await page.evaluate(
    `(() => { const mono = document.querySelector('.mono-menu-button'); const ardo = document.querySelector('${ARDO_MENU}'); return { mono: mono !== null && mono.checkVisibility(), ardo: ardo !== null && ardo.checkVisibility() }; })()`,
  );
  expect(!buttons.mono, "kit docs at 390px: the Monografie menu button shows beside Ardo's");
  expect(buttons.ardo, "kit docs at 390px: there is no documentation menu");
  await page.evaluate(`document.querySelector('${ARDO_MENU}').click()`);
  await page.evaluate("new Promise((resolve) => setTimeout(resolve, 300))");
  const menu = await page.evaluate(
    `(() => { const panel = document.querySelector('.ardo-mobile-panel'); if (panel === null) return { open: false, inside: false, links: 0 }; const box = panel.getBoundingClientRect(); return { open: true, inside: box.left >= 0 && box.right <= innerWidth, links: panel.querySelectorAll('.ardo-sidebar-tabs a').length && panel.querySelectorAll('.ardo-sidebar a').length && panel.querySelectorAll('.mono-docs-links a').length }; })()`,
  );
  expect(menu.open && menu.inside, "kit docs menu at 390px: it does not open inside the viewport");
  expect(
    menu.links > 0,
    "kit docs menu at 390px: it lacks the header's links, the sections or the pages",
  );
  await save("kit-docs-390-menu-open", await page.screenshot());
}

/** Ardo's menu button shows exactly where Ardo's sidebar folds away, and then the Monografie menu steps aside. */
async function reviewMonoDocsBar(page, origin) {
  for (const width of [980, 1024, 1100, 1440]) {
    await page.viewport(width, 900);
    await page.open(origin + KIT_DOCS);
    const state = await page.evaluate(
      `(() => { const button = document.querySelector('${ARDO_MENU}'); const sidebar = document.querySelector('.mono-ardo-shell .ardo-sidebar'); const mono = document.querySelector('.mono-header .mono-menu'); return { menu: button !== null && button.checkVisibility(), sidebar: sidebar !== null && sidebar.checkVisibility(), mono: mono !== null && mono.checkVisibility(), links: [...document.querySelectorAll('.mono-header .mono-menu nav a')].some((link) => link.checkVisibility()) }; })()`,
    );
    expect(
      state.menu !== state.sidebar,
      `kit docs at ${width}px: Ardo's menu button and sidebar show together or not at all`,
    );
    expect(
      !state.menu || !state.mono,
      `kit docs at ${width}px: the Monografie menu shows beside Ardo's`,
    );
    expect(
      state.menu || state.links,
      `kit docs at ${width}px: the header's links show neither in the bar nor in Ardo's menu`,
    );
  }
}

/** Unnamed tables take distinct names from their headings once the page runs. */
async function reviewTableNames(page, origin) {
  await page.viewport(1440, 900);
  await page.open(origin + KIT_DOCS);
  const names = await page.evaluate(
    `[...document.querySelectorAll('.mono-reading-table [role="region"]:not(:has(caption))')].map((region) => region.getAttribute('aria-label'))`,
  );
  expect(names.length >= 2, "kit docs: the sample has fewer than two reading tables");
  expect(
    names.every((name) => name.startsWith("Table: ")) && new Set(names).size === names.length,
    `kit docs: reading tables are not named after their headings (${names.join(", ")})`,
  );
}

/** The browser's accessible name follows rerenders of the same region and its peers. */
async function reviewTableNameChanges(page, origin) {
  await page.open(origin + KIT_DOCS);
  const input = ".mono-table-region:has(> #mono-convert-dimensions)";
  const peer = ".mono-table-region:has(> #mono-reference-dimensions)";
  await page.evaluate(
    `void (window.sampleTableRegion = document.querySelector(${JSON.stringify(input)}))`,
  );
  const steps = [
    [null, null, "Length dimensions (1 of 2)", "Length dimensions (2 of 2)"],
    ["mono-convert-input", "speed", "Speed dimensions", "Length dimensions"],
    ["mono-convert-input", "length", "Length dimensions (1 of 2)", "Length dimensions (2 of 2)"],
    ["mono-dimension-name-source", "label", "Source dimensions", "Length dimensions"],
    ["mono-dimension-name-source", "reference", "Input quantity dimensions", "Length dimensions"],
    [
      "mono-dimension-name-source",
      "caption",
      "Length dimensions (1 of 2)",
      "Length dimensions (2 of 2)",
    ],
  ];
  for (const [control, value, inputName, peerName] of steps) {
    if (control !== null) {
      await page.evaluate(`(() => {
        const select = document.getElementById(${JSON.stringify(control)});
        select.value = ${JSON.stringify(value)};
        select.dispatchEvent(new Event('change', { bubbles: true }));
        return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      })()`);
    }
    const currentInputName = await page.accessibleName(input);
    const currentPeerName = await page.accessibleName(peer);
    expect(
      currentInputName === inputName && currentPeerName === peerName,
      `kit docs: after ${value ?? "opening"}, expected regions ${inputName} and ${peerName}, got ${currentInputName} and ${currentPeerName}`,
    );
  }
  expect(
    await page.evaluate(
      `window.sampleTableRegion === document.querySelector(${JSON.stringify(input)})`,
    ),
    "kit docs: updating a table name replaced the region",
  );
}

/** On a wide screen the docs navigation and outline stay in view under the sticky header. */
async function reviewMonoDocsPanels(page, origin) {
  await page.viewport(1440, 900);
  await page.open(origin + KIT_DOCS);
  await page.evaluate("window.scrollTo(0, 2400)");
  const tops = await page.evaluate(
    `[...document.querySelectorAll('.mono-ardo-shell .ardo-sidebar, .mono-ardo-shell .ardo-page-rail')].map((panel) => Math.round(panel.getBoundingClientRect().top))`,
  );
  expect(
    tops.length === 2 && tops.every((top) => top >= 60 && top <= 100),
    `kit docs at 1440px: the side panels do not stay under the header (${tops.join(", ")})`,
  );
  await save("kit-docs-1440-scrolled", await page.screenshot());
}

/** Tab walks the bar in reading order, and every stop shows its focus. */
async function reviewKeyboard(page, origin) {
  await page.viewport(1440, 900);
  await page.open(`${origin}/`);
  const stops = [];
  for (const expected of HOME_TAB_ORDER) {
    await page.press("Tab");
    const stop = await page.evaluate(call(focused));
    stops.push(stop.name);
    expect(stop.shows, `keyboard: "${expected}" shows no focus ring`);
  }
  expect(
    stops.join(" > ") === HOME_TAB_ORDER.join(" > "),
    `keyboard: the bar's order is ${stops.join(" > ")}`,
  );
  await save("home-1440-focus", await page.screenshot());
}

/** The kit's chart grows its bars on request, and sets them at once for reduced motion. */
async function reviewMotion(page, origin) {
  const duration = `getComputedStyle(document.querySelector('.mono-bar')).transitionDuration`;
  await page.viewport(1440, 900);
  await page.media({ "prefers-reduced-motion": "no-preference" });
  await page.open(`${origin}/kit/`);
  expect((await page.evaluate(duration)) !== "0s", "motion: the chart's bars do not grow");
  await page.media({ "prefers-reduced-motion": "reduce" });
  await page.open(`${origin}/kit/`);
  expect((await page.evaluate(duration)) === "0s", "reduced motion: the chart's bars still grow");
}

// eslint-disable-next-line security/detect-non-literal-fs-filename -- a fixed directory inside this repository
await mkdir(out, { recursive: true });
const server = await serveStatic(build);
const browser = await launchBrowser(chrome);
try {
  const { page } = browser;
  // Stills are taken with motion at rest, so an entrance animation is never mistaken for a defect.
  await page.media({ "prefers-reduced-motion": "reduce" });
  for (const { name, path } of PAGES) {
    const url = server.origin + path;
    for (const width of WIDTHS) await reviewLayout(page, { name, url, width });
  }
  await reviewComponents(page, server.origin);
  await reviewProduct(page, server.origin);
  await reviewSpread(page, server.origin);
  await reviewHeaderAlignment(page, server.origin);
  await reviewMonoDocsMenu(page, server.origin);
  await reviewMonoDocsBar(page, server.origin);
  await reviewMonoDocsPanels(page, server.origin);
  await reviewTableNames(page, server.origin);
  await reviewTableNameChanges(page, server.origin);
  await reviewKeyboard(page, server.origin);
  await reviewCatalog(page, server.origin);
  await reviewHomeMenu(page, server.origin);
  await reviewMotion(page, server.origin);
} finally {
  await browser.close();
  server.close();
}

console.log(`${checks} checks, ${failures.length} failed. Captures in .impeccable/review/`);
for (const failure of failures) console.error(`  ✖ ${failure}`);
process.exitCode = failures.length === 0 ? 0 : 1;
