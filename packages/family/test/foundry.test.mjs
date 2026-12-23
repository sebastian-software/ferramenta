/** Foundry theme surface and shared Vanilla Extract homepage components. */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { createElement } from "react";

import { foundryTheme } from "../src/syntax.js";
import { extractedRule, mono, render } from "./helpers.mjs";

test("Foundry theme exports surface class, tokens, and dark syntax theme", () => {
  assert.equal(typeof mono.foundrySurface, "string");
  assert.ok(mono.foundrySurface.length > 0);
  assert.equal(typeof mono.foundryVars.enamel, "string");
  assert.equal(foundryTheme.type, "dark");
  assert.ok(foundryTheme.tokenColors.length > 10);
});

test("MonoHeroInstall and MonoCapabilityGrid render their controls and links", () => {
  const install = render(mono.MonoHeroInstall, {
    commands: [
      { id: "node", label: "Node.js", command: "npm install ferromark" },
      { id: "rust", label: "Rust", command: "cargo add ferromark" },
    ],
  });
  assert.ok(install.includes("npm install ferromark"));
  assert.ok(install.includes("Copy"));

  const grid = render(mono.MonoCapabilityGrid, {
    items: [
      {
        tag: "01 · Speed",
        title: "Fastest measured engine",
        summary: "Native arena AST.",
        meta: "#1 of 20",
        href: "#speed",
      },
    ],
  });
  assert.ok(grid.includes('href="#speed"'));
  assert.ok(grid.includes("Fastest measured engine"));
});

test("MonoRaceChart and MonoLayerStack render bars, metrics, and replay controls", () => {
  const race = render(mono.MonoRaceChart, {
    title: "Time for 155 documents",
    description: "Shorter bar wins.",
    ariaLabel: "Speed race",
    rows: [
      { id: "ferromark", label: "Ferromark", sub: "Rust", value: 1, own: true },
      { id: "peer", label: "Peer", sub: "JS", value: 14.2 },
    ],
  });
  assert.ok(race.includes("1.00×"));
  assert.ok(race.includes("14.20×"));
  assert.ok(race.includes("Replay race"));
  assert.ok(race.includes("<span>0×</span><span>5×</span>"), "the axis starts where the bars do");

  const stack = render(mono.MonoLayerStack, {
    layers: [
      {
        code: "L1",
        role: "Core",
        title: "CommonMark 0.31.2",
        metric: "652 / 652",
        status: "100% pass",
        chips: ["Strict blocks"],
        tone: "core",
      },
    ],
  });
  assert.ok(stack.includes("CommonMark 0.31.2"));
  assert.ok(stack.includes("652 / 652"));
});

test("MonoWorkbench, MonoModal, and MonoEcosystemFinale render cleanly", () => {
  const workbench = render(mono.MonoWorkbench, {
    tabs: [
      {
        id: "code",
        label: "Code",
        meta: "Zero JS",
        content: createElement(mono.MonoStagePair, {
          leftTitle: "Input",
          leftMeta: "a.md",
          leftBody: "src",
          rightTitle: "Output",
          rightMeta: "HTML",
          rightBody: "out",
          caption: "Note.",
        }),
      },
    ],
  });
  assert.ok(workbench.includes('id="code"'));
  assert.ok(workbench.includes("Input"));

  const modal = render(mono.MonoModal, {
    open: false,
    title: "Benchmark table",
    onClose() {},
    children: createElement("p", null, "Hidden table data"),
  });
  assert.ok(modal.includes("hidden"));
  assert.ok(modal.includes("Hidden table data"));

  const finale = render(mono.MonoEcosystemFinale, {
    product: "ferromark",
    title: "Built in Mainz",
  });
  assert.ok(finale.includes('data-filtered="ferromark"'));
  assert.ok(finale.includes("Sebastian Software"));
  assert.ok(finale.includes("Sebastian Consulting"));
  assert.ok(finale.includes("ferramenta.dev"));
});

/** The class of the first element whose markup matches `pattern`. */
function classOf(html, pattern) {
  const name = pattern.exec(html)?.[1];
  assert.ok(name, `no class for ${pattern}`);
  return name.split(" ").at(-1);
}

function luminance(hex) {
  const [red, green, blue] = [1, 3, 5].map((at) => {
    const channel = Number.parseInt(hex.slice(at, at + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** WCAG contrast ratio of two six-digit hex colors. */
function contrast(first, second) {
  const [low, high] = [luminance(first), luminance(second)].toSorted((a, b) => a - b);
  return (high + 0.05) / (low + 0.05);
}

test("the Foundry header hands its menu, buttons and Ardo's controls dark-surface tokens", () => {
  const page = `.${mono.foundrySurface}`;
  const palette = extractedRule(`${page} .mono-header, ${page} .mono-footer`);
  const token = (name) => palette.split(`${name}: `)[1].slice(0, 7);
  for (const ink of ["--mono-ink", "--mono-ink-2", "--mono-ink-3", "--mono-oxide"]) {
    for (const ground of ["--mono-paper", "--mono-sheet"]) {
      const ratio = contrast(token(ink), token(ground));
      assert.ok(ratio >= 4.5, `${ink} on ${ground} reaches only ${ratio.toFixed(2)}:1`);
    }
  }
  const ardo = extractedRule(`${page} .mono-header`);
  assert.ok(ardo.includes("--ardo-color-text: var(--mono-ink);"), "search and menu icons");
  assert.ok(ardo.includes("--ardo-color-textLight: var(--mono-ink-2);"), "links and close button");
  assert.ok(ardo.includes("--ardo-color-bg: var(--mono-sheet);"), "the mobile panel's ground");
});

test("a long install command scrolls beside a copy button that keeps its size", () => {
  const html = render(mono.MonoHeroInstall, {
    commands: [{ id: "rust", label: "Rust", command: "cargo add ferrisma --features jpeg,avif" }],
  });
  const code = extractedRule(`.${classOf(html, /<code class="([^"]+)"/u)}`);
  for (const rule of ["min-width: 0", "overflow-x: auto", "white-space: nowrap"]) {
    assert.ok(code.includes(rule), `the command needs ${rule}`);
  }
  const copy = extractedRule(`.${classOf(html, /<button type="button" class="([^"]+)"/u)}`);
  assert.ok(copy.includes("flex-shrink: 0") && copy.includes("white-space: nowrap"));
  const prompt = extractedRule(`.${classOf(html, /<span class="([^"]+)" aria-hidden/u)}`);
  assert.ok(prompt.includes("flex-shrink: 0"));
});

test("a long modal subtitle wraps instead of squeezing the close button", () => {
  const html = render(mono.MonoModal, {
    open: true,
    title: "Figures",
    subtitle: "A long subtitle",
    onClose() {},
    children: "x",
  });
  assert.ok(
    extractedRule(`.${classOf(html, /<div class="([^"]+)"><h3/u)}`).includes("min-width: 0"),
  );
  const close = extractedRule(`.${classOf(html, /<button type="button" class="([^"]+)"/u)}`);
  assert.ok(close.includes("flex-shrink: 0") && close.includes("white-space: nowrap"));
});

test("the modal's scrolling body is a named region with a tab stop", () => {
  const html = render(mono.MonoModal, { open: true, title: "Figures", onClose() {} });
  const id = /<h3 id="([^"]+)"/u.exec(html)?.[1];
  assert.ok(id, "the title names the region");
  const [, name, attributes] = /<div class="([^"]+)" (role="region"[^>]*)>/u.exec(html);
  assert.ok(attributes.includes(`aria-labelledby="${id}"`) && attributes.includes('tabindex="0"'));
  assert.ok(extractedRule(`.${name}`).includes("overflow-y: auto"));
  assert.ok(extractedRule(`.${name}.${name}:focus-visible`).includes("outline-offset: -3px"));
});

test("a bare mono-table leaves the scrolling to the region that holds the tab stop", async () => {
  const css = await readFile(new URL("../styles/monografie-docs.css", import.meta.url), "utf8");
  const rule = /\.mono \.mono-table-region > \.mono-table \{([^}]*)\}/u.exec(css)?.[1];
  assert.ok(rule?.includes("display: table") && rule.includes("overflow: visible"));
  const figures = render(mono.MonoBenchmark, {
    title: "Speed",
    description: "d",
    conditions: "c",
    tasks: [{ value: "a", label: "A", rows: [{ id: "x", label: "X", value: 1 }] }],
  });
  assert.match(
    figures,
    /class="mono-table-region"[^>]*tabindex="0"[^>]*><table class="mono-table">/u,
  );
});

/** The first Foundry theme rule that covers a TextMate scope. */
function themeRule(scope) {
  return foundryTheme.tokenColors.find(({ scope: list }) => {
    const parts = list.split(", ");
    return parts.includes(scope) || parts.some((part) => scope.startsWith(`${part}.`));
  });
}

test("foundryTheme sets CSS property names apart from plain text", () => {
  for (const scope of [
    "support.type.property-name.css",
    "support.type.vendored.property-name.css",
    "support.type.property-name.json",
    "meta.property-name.css",
  ]) {
    const color = themeRule(scope)?.settings.foreground;
    assert.ok(color, `${scope} has no color`);
    assert.notEqual(color, foundryTheme.fg);
    assert.ok(contrast(color, foundryTheme.bg) >= 4.5);
  }
});

test("MonoFinaleBand puts chapters on the finale's light ground", () => {
  const band = render(mono.MonoFinaleBand, { children: "Applications" });
  const finale = render(mono.MonoEcosystemFinale, { product: "ferromark", title: "Built here" });
  const [, className] = /class="([^"]+)"/u.exec(band) ?? [];
  assert.ok(className);
  assert.ok(band.includes("Applications"));
  assert.ok(finale.startsWith(`<div class="${className}">`));
});

test("Foundry covers the family overview's own parts", () => {
  for (const part of [
    ".mono-tool-picker button",
    ".mono-catalog-entry summary",
    ".mono-engine-status",
  ])
    assert.ok(extractedRule(`.${mono.foundrySurface} ${part}`), `no Foundry rule for ${part}`);
});
