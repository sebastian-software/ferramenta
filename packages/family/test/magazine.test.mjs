import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { productArt } from "../../../design/ferra/product-art.mjs";
import {
  IDENTITIES,
  MonoApplications,
  MonoBenchmark,
  MonoBeside,
  MonoChapter,
  MonoCompare,
  MonoCoverage,
  MonoDemo,
  MonoExampleSwitch,
  MonoFamilyShowcase,
  MonoFeatureMatrix,
  MonoFigures,
  MonoFileTree,
  MonoInstall,
  MonoMagazineHero,
  MonoProductIcon,
  MonoProductPage,
  MonoQuestions,
  MonoSourceLines,
} from "../dist/monografie.js";
import { assertInOrder, render } from "./helpers.mjs";

test("the magazine opens with an instrument before the title and pitch", () => {
  const html = render(MonoMagazineHero, {
    product: IDENTITIES[0],
    instrumentLabel: "Sample instrument",
    title: "Sample",
    subtitle: "Units",
    children: "Convert a distance.",
  });
  assertInOrder(
    html,
    [
      'class="mono-hero-art"',
      'class="ferra-instrument"',
      "<h1>Sample</h1>",
      "Units",
      "Convert a distance.",
    ],
    "opening spread",
  );
});

test("the family showcase renders just the selected photograph", () => {
  const html = render(MonoFamilyShowcase, {
    photos: {
      ferramenta: { src: "case-large.webp", small: "case-small.webp", alt: "Tool case" },
      ferroni: { src: "reader-large.webp", small: "reader-small.webp", alt: "Reader" },
    },
  });
  assert.match(html, /case-small.webp 960w, case-large.webp 2160w/u);
  assert.match(html, /alt="Tool case"/u);
  assert.doesNotMatch(html, /reader-large|reader-small|ferra-instrument/u);
});

test("each product ships the two drawings used on either side of 48 px", async () => {
  const css = await readFile(new URL("../styles/product-icons.css", import.meta.url), "utf8");
  for (const product of IDENTITIES) {
    for (const [size, art] of [
      [47, 32],
      [48, 128],
    ]) {
      const file = `marks/${product}-${art}.svg`;
      const selector = `data-product="${product}" data-art="${art}"`;
      assert.ok(render(MonoProductIcon, { product, size }).includes(selector));
      assert.ok(css.includes(`[${selector.replace(" ", "][")}]`));
      assert.ok(css.includes(file));
      const svg = await readFile(new URL(`../styles/${file}`, import.meta.url), "utf8");
      assert.equal(svg.trim(), productArt(product, art));
    }
  }
});

test("the comparison shows both specimens before hydration", () => {
  const html = render(MonoCompare, {
    label: "Preview",
    before: { label: "Source", content: "one pound" },
    after: { label: "Result", content: "453.6 g" },
  });
  assertInOrder(
    html,
    ['aria-label="Preview"', 'data-view="both"', "one pound", "453.6 g"],
    "comparison",
  );
});

test("example switch renders its first result before hydration", () => {
  const props = { label: "Choose a unit", examples: [] };
  assert.equal(render(MonoExampleSwitch, props), "");
  const html = render(MonoExampleSwitch, {
    ...props,
    examples: [
      { label: "Feet", value: "ft", content: "5,280 feet" },
      { label: "Meters", value: "m", content: "1,609.344 meters" },
    ],
  });
  assert.match(html, /5,280 feet/);
  assert.doesNotMatch(html, /1,609/);
});

test("the product template connects the opening to installation without a runtime selector for one command", () => {
  const html = render(MonoProductPage, {
    hero: {
      product: IDENTITIES[0],
      title: "Sample",
      instrumentLabel: "Sample instrument",
      subtitle: "Convert",
      pitch: "Try it.",
    },
    guide: "/guide/",
    install: {
      label: "Installation",
      title: "Get started",
      commands: [{ label: "Rust", value: "rust", command: "cargo add sample" }],
    },
    children: "Example chapter",
  });
  assertInOrder(
    html,
    ['href="#install"', 'href="/guide/"', "Example chapter", 'id="install"', "cargo add sample"],
    "product template",
  );
  assert.doesNotMatch(html, /mono-seg/);
  assert.match(html, /class="mono-bench"/u);
});

test("demos keep markup in source text literal", () => {
  const html = render(MonoDemo, {
    label: "Example",
    examples: [{ label: "Markup", value: "html", input: "<b>Hello</b>", output: "Hello" }],
  });
  assert.match(html, /&lt;b&gt;Hello&lt;\/b&gt;/);
  assert.doesNotMatch(html, /<b>Hello/);
});

test("empty data leaves no inactive controls", () => {
  assert.equal(render(MonoDemo, { examples: [], label: "Example" }), "");
  assert.equal(render(MonoInstall, { commands: [] }), "");
  assert.equal(render(MonoBenchmark, { tasks: [], title: "Time" }), "");
});

test("coverage distinguishes zero passes from missing measurements", () => {
  const html = render(MonoCoverage, {
    caption: "Runs",
    columns: [
      { key: "a", label: "Suite A" },
      { key: "b", label: "Suite B" },
    ],
    rows: [{ id: "sample", label: "Sample", scores: { a: { passed: 0, total: 10 }, b: null } }],
  });
  assertInOrder(html, ["0 / 10", "Not measured"], "suite results");
});

test("filtered applications only include direct users", () => {
  const html = render(MonoApplications, { engine: "ferromark" });
  assert.match(html, /data-brand="ardo"/);
  assert.match(html, /data-brand="palamedes"/);
  assert.doesNotMatch(html, /data-brand="dalo"/);
});

test("the feature matrix distinguishes failed checks from missing results", () => {
  const html = render(MonoFeatureMatrix, {
    caption: "Features",
    exampleLabel: "Case",
    columns: ["one", "two", "three"].map((key) => ({ key, label: key })),
    rows: [
      { id: "sample", label: "Precision", example: "0.5", support: { one: true, two: false } },
    ],
  });
  assertInOrder(html, ["Precision", "0.5", "Yes", "No", "Untested"]);
});

test("a photo replaces the opening cutout without a dialog", () => {
  const html = render(MonoMagazineHero, {
    product: IDENTITIES[0],
    instrumentLabel: "A reader",
    title: "Sample",
    subtitle: "Units",
    children: "Convert",
    photo: { src: "large.webp", small: "small.webp" },
  });
  assert.match(html, /small\.webp 960w, large\.webp 2160w/u);
  assert.match(html, /fetchPriority="high"/iu);
  assert.doesNotMatch(html, /<button|<dialog|aria-haspopup/u);
  assert.match(html, /alt="A reader"/u);
  assert.doesNotMatch(html, /ferra-instrument/u);
});

test("the file tree groups shared folders and names each outcome", () => {
  const html = render(MonoFileTree, {
    label: "Conversions",
    files: [
      { path: "recipes/bread.txt", status: "Converted", selected: true },
      { path: "recipes/drafts/bread.txt", status: "Skipped" },
    ],
  });
  assert.equal(html.split("recipes/").length, 2);
  assertInOrder(
    html,
    [
      'aria-label="Conversions"',
      "recipes/",
      "data-selected",
      "bread.txt",
      "Converted",
      "drafts/",
      "bread.txt",
      "Skipped",
    ],
    "file results",
  );
});

test("numbered source escapes HTML and marks one-based diagnostic lines", () => {
  const html = render(MonoSourceLines, {
    marked: [2],
    lines: [{ tokens: [{ text: "first" }] }, { tokens: [{ text: "<img>" }] }],
  });
  assert.equal(html.split("data-marked").length, 2);
  assertInOrder(html, ["first", "data-marked", "&lt;img&gt;"], "reported line");
});

test("a chapter opens with its bridge, label, heading and lead, never mirrored", () => {
  const html = render(MonoChapter, {
    id: "speed",
    label: "Performance",
    bridge: "Correct first.",
    title: "Where does the time go?",
    lead: "Compare the cost.",
    align: "end",
    tone: "sheet",
    children: "Chart",
  });
  assertInOrder(
    html,
    [
      'data-tone="paper"',
      'class="mono-chapter-head"',
      'class="mono-bridge">Correct first.',
      'class="mono-folio">Performance',
      "<h2>Where does the time go?</h2>",
      'class="mono-lead">Compare the cost.',
      "Chart",
    ],
    "chapter head",
  );
  assert.doesNotMatch(html, /data-align/u);
});

test("an illustration follows the text it stands beside", () => {
  const html = render(MonoBeside, { figure: "Drawing", children: "Explanation" });
  assertInOrder(
    html,
    ['class="mono-beside"', "Explanation", 'class="mono-beside-figure">Drawing'],
    "illustration beside text",
  );
});

test("figures name each fact before its value and questions stay closed", () => {
  const figures = render(MonoFigures, {
    label: "Facts",
    items: [{ value: "38", label: "Dimensions", description: "Invented." }],
  });
  assertInOrder(
    figures,
    ['aria-label="Facts"', "<dt>Dimensions</dt>", ">38</dd>", "Invented."],
    "figures",
  );
  const questions = render(MonoQuestions, { items: [{ question: "Real?", answer: "No." }] });
  assert.match(questions, /<details><summary>Real\?<\/summary>/u);
});
