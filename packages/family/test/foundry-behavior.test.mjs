/** Foundry components in a DOM: the modal's focus and the workbench's anchors. */
import { JSDOM } from "jsdom";
import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { act, createElement } from "react";

import { mono } from "./helpers.mjs";

const { window } = new JSDOM("<!doctype html><body></body>", {
  pretendToBeVisual: true,
  url: "https://example.test/",
});
Object.assign(globalThis, {
  IS_REACT_ACT_ENVIRONMENT: true,
  addEventListener: window.addEventListener.bind(window),
  document: window.document,
  Element: window.Element,
  HTMLAnchorElement: window.HTMLAnchorElement,
  HTMLElement: window.HTMLElement,
  location: window.location,
  removeEventListener: window.removeEventListener.bind(window),
  window,
});
// React DOM looks for the document when it loads, so it comes after the globals.
const { createRoot } = await import("react-dom/client");

const { document } = window;
let unmount = async () => {};

/** Renders into a fresh container; resolves to a function that renders again. */
async function mount(element) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  unmount = async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
  };
  const update = async (next) => {
    await act(async () => {
      root.render(next);
    });
  };
  await update(element);
  return update;
}

afterEach(async () => {
  await unmount();
  window.history.replaceState(null, "", "/");
});

const modal = (open) =>
  createElement(
    "div",
    null,
    createElement("button", { id: "opener", type: "button" }, "Open"),
    createElement(mono.MonoModal, { open, title: "Figures", onClose() {} }, "Table"),
  );

test("MonoModal takes the focus while open and gives it back when closed", async () => {
  const update = await mount(modal(false));
  const opener = document.querySelector("#opener");
  opener.focus();
  await update(modal(true));
  assert.equal(document.activeElement.getAttribute("aria-label"), "Close Figures");
  // A new onClose on every render must not pull the focus back to the button.
  const dialog = document.querySelector('[role="dialog"]');
  dialog.tabIndex = -1;
  dialog.focus();
  await update(modal(true));
  assert.equal(document.activeElement, dialog);
  await update(modal(false));
  assert.equal(document.activeElement, opener);
});

test("MonoModal leaves the focus alone when its opener is gone", async () => {
  const opener = document.createElement("button");
  document.body.append(opener);
  const update = await mount(modal(false));
  opener.focus();
  await update(modal(true));
  opener.remove();
  await update(modal(false));
  assert.notEqual(document.activeElement, opener);
});

const activeTab = () => document.querySelector('[role="tab"][aria-selected="true"]').id;

/** Clicks and waits for the `hashchange` a new hash fires. */
async function click(selector) {
  await act(async () => {
    document.querySelector(selector).click();
    await new Promise((resolve) => {
      setTimeout(resolve, 20);
    });
  });
  return activeTab();
}

test("MonoWorkbench follows an anchor again after a tab was picked by hand", async () => {
  await mount(
    createElement(
      "div",
      null,
      ["code", "tables", "install"].map((id) =>
        createElement("a", { key: id, href: `#${id}` }, id),
      ),
      createElement(mono.MonoWorkbench, {
        tabs: ["start", "code", "tables"].map((id) => ({ id, label: id, meta: id, content: id })),
      }),
    ),
  );
  assert.equal(activeTab(), "start");
  assert.equal(await click('a[href="#code"]'), "code");
  assert.equal(await click("#tables"), "tables");
  assert.equal(await click('a[href="#code"]'), "code", "the hash did not change");
  assert.equal(await click("#start"), "start");
  assert.equal(await click('a[href="#tables"]'), "tables", "a new hash wins over the manual tab");
  assert.equal(await click('a[href="#code"]'), "code", "an earlier manual tab does not come back");
  assert.equal(await click("#tables"), "tables");
  assert.equal(await click('a[href="#install"]'), "tables", "another section's anchor");
});
