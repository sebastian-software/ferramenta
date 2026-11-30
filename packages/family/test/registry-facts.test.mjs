/**
 * The registry-facts policy behind the release figures a page shows: live over
 * snapshot over the registry's fallback, asked only for packages the family
 * owns, from one metrics document where it answers.
 */
import assert from "node:assert/strict";
import { test } from "node:test";

import { kit, member } from "./helpers.mjs";

test("registry facts: live over snapshot over fallback, and only owned packages are asked for", () => {
  const tool = kit.family.find((member) => member.name === "ferrocat");
  const stat = {
    crates: { version: "3.4.2", downloads: 10 },
    npm: { version: "0.2.0", lastMonth: 5 },
  };
  assert.deepEqual(kit.toolFacts(tool, stat), {
    version: "3.4.2",
    crateDownloads: 10,
    onCrates: true,
    adapter: true,
  });
  assert.equal(
    kit.toolFacts(tool, stat, { crates: { version: "3.5.0", downloads: 11 } }).version,
    "3.5.0",
  );
  assert.equal(kit.toolFacts(tool, undefined).version, tool.version, "the registry's fallback");
  assert.equal(
    kit.toolFacts(tool, {
      crates: null,
      npm: { version: "1.0.0", lastMonth: 0, placeholder: true },
    }).adapter,
    false,
    "a held npm name is no adapter",
  );

  const request = kit.liveRequestFor({
    ferroni: { crates: { version: "1", downloads: 1 }, npm: null },
    ferrocat: stat,
    palamedes: { crates: null, npm: { version: "1", lastMonth: 1, placeholder: true } },
    ferriki: { crates: null, npm: { version: "1", lastMonth: 1 } },
  });
  assert.deepEqual(request.crates, ["ferroni", "ferrocat"]);
  assert.deepEqual(
    request.npm,
    ["@ferriki/core"],
    "npm only where no crate carries the version, under the published name",
  );
  assert.deepEqual(kit.liveRequestFor({ stranger: stat }), { crates: [], npm: [] });
});

test("a member is published under its override, else under its name", () => {
  const ferriki = member("ferriki");
  assert.equal(kit.packageName(ferriki, "npm"), "@ferriki/core");
  assert.equal(kit.packageName(ferriki, "crates"), "ferriki", "no crate override, so its name");
  assert.equal(kit.packageName(member("ferrigura"), "npm"), "@ferrigura/core");
  assert.equal(kit.packageName(member("ferromark"), "npm"), "ferromark");
  for (const tool of kit.family) {
    for (const [registry, name] of Object.entries(tool.packages ?? {})) {
      assert.notEqual(name, tool.name, `${tool.name}: an override that repeats the name`);
      assert.match(name, /^[@a-z0-9][a-z0-9./_-]*$/u, `${tool.name} ${registry}: a package name`);
    }
  }
});

const body = (value) => ({ ok: true, json: async () => value });
const metricsDoc = (sources = { github: "ok", crates: "ok", npm: "ok" }) => ({
  schema: 1,
  generatedAt: "2026-09-24T12:00:00Z",
  sources,
  github: {
    ferriki: { stars: 0, forks: 1, release: { tag: "v9.3.0", version: "9.3.0", publishedAt: "x" } },
  },
  crates: {
    ferroni: { version: "9.0.0", downloads: 5, recentDownloads: 1, publishedAt: "x" },
    "someone-else": { version: "1.0.0", downloads: 1, recentDownloads: 1, publishedAt: "x" },
  },
  npm: { ferromark: { version: "9.1.0", monthlyDownloads: 7, publishedAt: "x" } },
});
const verified = { ferroni: { crates: { version: "1", downloads: 1 }, npm: null } };

test("family facts come from the metrics document in one request", async (t) => {
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    calls.push({ url: String(url), cache: options?.cache });
    return body(metricsDoc());
  });
  const facts = await kit.fetchFamilyFacts(verified);
  assert.deepEqual(
    calls,
    [{ url: kit.METRICS_URL, cache: "no-cache" }],
    "the page revalidates its metrics document and asks no registry when the service answered",
  );
  assert.deepEqual(facts.ferroni, { crates: { version: "9.0.0", downloads: 5 } });
  assert.deepEqual(facts.ferromark, { npm: { version: "9.1.0", lastMonth: 7 } });
  assert.equal(facts["someone-else"], undefined, "only family members");
  assert.deepEqual(facts.ferriki, { release: { version: "9.3.0" } }, "a Git-only tool's release");
  const ferriki = kit.family.find((tool) => tool.name === "ferriki");
  assert.equal(kit.toolFacts(ferriki, { crates: null, npm: null }, facts.ferriki).version, "9.3.0");
  assert.equal(
    kit.toolFacts(ferriki, { crates: null, npm: null, release: { version: "9.2.0" } }).version,
    "9.2.0",
    "the snapshot's release before the registry's hand-set fallback",
  );

  // Without a snapshot the live facts stand on their own: a sibling site gets figures too.
  const ferroni = kit.family.find((tool) => tool.name === "ferroni");
  assert.equal(kit.toolFacts(ferroni, undefined, facts.ferroni).version, "9.0.0");
});

test("metrics older than the snapshot are ignored and verified registries are queried", async (t) => {
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url) => {
    calls.push(String(url));
    if (String(url) === kit.METRICS_URL) return body(metricsDoc());
    if (String(url).includes("/crates?")) {
      return body({ crates: [{ id: "ferroni", max_stable_version: "2.0.0", downloads: 2 }] });
    }
    throw new Error("unexpected request");
  });
  const facts = await kit.fetchFamilyFacts(verified, {
    snapshotGeneratedAt: "2026-09-25T05:00:00Z",
  });
  assert.deepEqual(calls, [
    kit.METRICS_URL,
    `${kit.REGISTRY_ENDPOINTS.crates}/crates?ids[]=ferroni&per_page=1`,
  ]);
  assert.deepEqual(facts.ferroni, { crates: { version: "2.0.0", downloads: 2 } });
});

test("a registry the metrics service did not answer is asked directly, for verified names only", async (t) => {
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url) => {
    calls.push(String(url));
    if (String(url) === kit.METRICS_URL) {
      return body(metricsDoc({ github: "ok", crates: "error", npm: "ok" }));
    }
    if (String(url).includes("/crates?")) {
      return body({ crates: [{ id: "ferroni", max_stable_version: "9.9.9", downloads: 42 }] });
    }
    throw new Error("offline");
  });
  const facts = await kit.fetchFamilyFacts(verified);
  assert.equal(calls.length, 2, "the document, then crates.io");
  assert.equal(facts.ferroni.crates.version, "9.9.9");
});

test("with the metrics service down, the page falls back to the registries", async (t) => {
  t.mock.method(globalThis, "fetch", async (url) => {
    if (String(url).includes("/crates?")) {
      return body({ crates: [{ id: "ferroni", max_stable_version: "9.9.9", downloads: 42 }] });
    }
    return { ok: false, json: async () => ({}) };
  });
  const facts = await kit.fetchFamilyFacts(verified);
  assert.equal(facts.ferroni.crates.version, "9.9.9");
  assert.deepEqual(
    await kit.fetchFamilyFacts({}),
    {},
    "nothing verified, nothing asked, nothing shown",
  );
});

test("live facts for a member published under another name are asked for under it", async (t) => {
  const calls = [];
  const diagramRenderer = member("ferrigura");
  t.mock.method(globalThis, "fetch", async (url) => {
    calls.push(String(url));
    if (String(url) === kit.METRICS_URL) {
      return body({
        ...metricsDoc(),
        crates: { ferriki: { version: "9.4.0", downloads: 3, recentDownloads: 1 } },
        npm: {
          "@ferriki/core": { version: "9.4.1", monthlyDownloads: 8 },
          ferriki: { version: "0.0.1", monthlyDownloads: 99 },
          "@ferrigura/core": { version: "9.4.2", monthlyDownloads: 7 },
          [diagramRenderer.name]: { version: "0.0.1", monthlyDownloads: 99 },
        },
      });
    }
    throw new Error("unexpected request");
  });
  const facts = await kit.fetchFamilyFacts({});
  assert.deepEqual(facts.ferriki, {
    crates: { version: "9.4.0", downloads: 3 },
    npm: { version: "9.4.1", lastMonth: 8 },
    release: { version: "9.3.0" },
  });
  assert.deepEqual(facts[diagramRenderer.name], { npm: { version: "9.4.2", lastMonth: 7 } });
  assert.deepEqual(calls, [kit.METRICS_URL]);
});

test("a scoped npm package is asked for on its own, and its facts land on its member", async (t) => {
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url) => {
    calls.push(String(url));
    const { npmDownloads, npmRegistry } = kit.REGISTRY_ENDPOINTS;
    if (String(url) === `${npmDownloads}/point/last-month/@ferriki/core`) {
      return body({ downloads: 8, package: "@ferriki/core" });
    }
    if (String(url) === `${npmDownloads}/point/last-month/ferromark,ardo`) {
      return body({ ferromark: { downloads: 7 }, ardo: { downloads: 6 } });
    }
    if (String(url) === `${npmRegistry}/${encodeURIComponent("@ferriki/core")}/latest`) {
      return body({ version: "9.4.1" });
    }
    if (String(url).endsWith("/latest")) return body({ version: "3.0.0" });
    return { ok: false, json: async () => ({}) };
  });
  const live = await kit.fetchLiveRegistry({
    crates: [],
    npm: ["ferromark", "@ferriki/core", "ardo"],
  });
  assert.deepEqual(live["@ferriki/core"], { npm: { version: "9.4.1", lastMonth: 8 } });
  assert.deepEqual(live.ferromark, { npm: { version: "3.0.0", lastMonth: 7 } });
  assert.equal(
    calls.filter((url) => url.includes("/point/last-month/")).length,
    2,
    "one bulk request for the unscoped names, one for the scoped package",
  );

  const adapter = { crates: null, npm: { version: "1", lastMonth: 1 } };
  const facts = await kit.fetchFamilyFacts(
    { ferriki: adapter, ferromark: adapter },
    { metrics: false },
  );
  assert.deepEqual(facts.ferriki, { npm: { version: "9.4.1", lastMonth: 8 } });
  assert.equal(facts["@ferriki/core"], undefined, "keyed by member, not by package");
  assert.equal(kit.toolFacts(member("ferriki"), adapter, facts.ferriki).version, "9.4.1");
});

test("release freshness follows each GitHub observation across refreshes", async (t) => {
  const monday = "2026-09-21T12:00:00Z";
  const tuesday = "2026-09-22T12:00:00Z";
  const wednesday = "2026-09-23T12:00:00Z";
  let doc = { ...metricsDoc(), generatedAt: tuesday };
  t.mock.method(globalThis, "fetch", async () => (doc ? body(doc) : { ok: false }));
  const tool = member("ferriki");
  const snapshot = {
    ferriki: { crates: null, npm: null, release: { version: "9.2.0" }, releaseObservedAt: monday },
  };
  let facts = await kit.fetchFamilyFacts(snapshot, { snapshotGeneratedAt: wednesday });
  assert.equal(kit.toolFacts(tool, snapshot.ferriki, facts.ferriki).version, "9.3.0");
  snapshot.ferriki.releaseObservedAt = wednesday;
  facts = await kit.fetchFamilyFacts(snapshot, { snapshotGeneratedAt: wednesday });
  assert.equal(kit.toolFacts(tool, snapshot.ferriki, facts.ferriki).version, "9.2.0");
  doc = null;
  facts = await kit.fetchFamilyFacts(snapshot, { snapshotGeneratedAt: wednesday });
  assert.equal(kit.toolFacts(tool, snapshot.ferriki, facts.ferriki).version, "9.2.0");
});

test("a confirmed absent release differs from an outage", async (t) => {
  let doc = {
    ...metricsDoc(),
    sources: { ...metricsDoc().sources, releases: "ok" },
    github: { ferriki: { release: null } },
  };
  t.mock.method(globalThis, "fetch", async () => body(doc));
  const snapshot = { ferriki: { crates: null, npm: null, release: { version: "9.2.0" } } };
  let facts = await kit.fetchFamilyFacts(snapshot);
  assert.equal(
    kit.toolFacts(member("ferriki"), snapshot.ferriki, facts.ferriki).version,
    member("ferriki").version,
  );
  doc = { ...doc, sources: { ...doc.sources, releases: "error" } };
  facts = await kit.fetchFamilyFacts(snapshot);
  assert.equal(kit.toolFacts(member("ferriki"), snapshot.ferriki, facts.ferriki).version, "9.2.0");
});

test("unknown snapshot members accept older positive metrics, but undated absences do not erase facts", async (t) => {
  let doc = { ...metricsDoc(), sources: { ...metricsDoc().sources, releases: "ok" } };
  t.mock.method(globalThis, "fetch", async () => body(doc));
  const snapshot = { ferriki: { crates: null, npm: null } };
  let facts = await kit.fetchFamilyFacts(snapshot, { snapshotGeneratedAt: "2026-09-25T12:00:00Z" });
  assert.equal(facts.ferriki.release.version, "9.3.0");
  doc = { ...doc, generatedAt: undefined, github: { ferriki: { release: null } } };
  const known = { ferriki: { ...snapshot.ferriki, release: { version: "9.2.0" } } };
  facts = await kit.fetchFamilyFacts(known);
  assert.equal(kit.toolFacts(member("ferriki"), known.ferriki, facts.ferriki).version, "9.2.0");
});
