/** Foundry theme surface and shared Vanilla Extract homepage components. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";

import { foundryTheme } from "../src/syntax.js";
import { mono, render } from "./helpers.mjs";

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
