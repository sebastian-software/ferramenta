import assert from "node:assert/strict";
import test from "node:test";

import {
  IDENTITIES,
  MonoChapter,
  MonoFamilyShowcase,
  MonoMagazineHero,
  MonoProductPage,
} from "../dist/monografie.js";
import { assertInOrder, render } from "./helpers.mjs";

test("a photograph opens as a banner with the promise as the page's heading", () => {
  const html = render(MonoMagazineHero, {
    product: IDENTITIES[0],
    photo: { src: "opening-2160.webp", small: "opening-960.webp" },
    banner: { src: "banner-2880.webp", small: "banner-1280.webp" },
    instrumentLabel: "Sample instrument",
    title: "Sample",
    kicker: "Units · Rust",
    subtitle: "Convert anything.",
    children: "Convert a distance.",
    figures: [
      { value: 12, label: "units", href: "#units" },
      { value: "3×", label: "faster", href: "#speed" },
    ],
  });
  assertInOrder(
    html,
    [
      `class="mono-banner" data-product="${IDENTITIES[0]}" data-source="banner"`,
      "banner-1280.webp 1280w, banner-2880.webp 2880w",
      "<strong>Sample</strong>",
      "Units · Rust",
      "<h1>Convert anything.</h1>",
      "Convert a distance.",
      'class="mono-hero-figures"',
      'href="#units"',
      'href="#speed"',
    ],
    "banner opening",
  );
  assert.doesNotMatch(html, /opening-2160/u);
  const fallback = render(MonoMagazineHero, {
    product: IDENTITIES[0],
    photo: { src: "opening-2160.webp", small: "opening-960.webp" },
    instrumentLabel: "Sample instrument",
    title: "Sample",
    subtitle: "Convert anything.",
    children: "Convert a distance.",
  });
  assert.match(fallback, /data-source="photo"/u);
  assert.match(fallback, /opening-960.webp 960w, opening-2160.webp 2160w/u);
  assert.doesNotMatch(fallback, /mono-hero-figures/u);
});

test("chapters never invert: graphite renders as the steel plate", () => {
  for (const tone of ["graphite", "steel"]) {
    const html = render(MonoChapter, {
      id: "pause",
      label: "Pause",
      title: "T",
      tone,
      children: "x",
    });
    assert.match(html, /data-tone="steel"/u);
  }
});

test("the product page ends with the workbench and an optional closing line", () => {
  const props = {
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
  };
  assert.doesNotMatch(render(MonoProductPage, props), /mono-close/u);
  const closed = render(MonoProductPage, {
    ...props,
    close: { line: "Convert once.", text: "The guide covers the rest." },
  });
  assertInOrder(
    closed,
    [
      'class="mono-bench"',
      "cargo add sample",
      'class="mono-close"',
      "Convert once.",
      "The guide covers the rest.",
      'href="/guide/"',
    ],
    "closing line",
  );
});

test("the family showcase opens on a member's banner when it has one", () => {
  const html = render(MonoFamilyShowcase, {
    photos: {
      ferramenta: {
        src: "case-large.webp",
        small: "case-small.webp",
        alt: "Tool case",
        banner: { src: "case-banner-2880.webp", small: "case-banner-1280.webp" },
      },
    },
  });
  assert.match(html, /data-product="ferramenta" data-source="banner"/u);
  assert.match(html, /case-banner-1280.webp 1280w, case-banner-2880.webp 2880w/u);
  assert.doesNotMatch(html, /case-large/u);
});
