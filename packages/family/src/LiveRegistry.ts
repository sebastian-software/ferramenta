/* eslint-disable max-lines -- Registry fetching and snapshot policy share one public module. */
/* oxlint-disable eslint/max-lines -- Registry fetching and snapshot policy share one public module. */
import { useEffect, useState } from "react";

import { family, type FamilyTool, packageName } from "./family.js";
import { mergeReleaseFacts } from "./ReleaseFreshness.ts";

/*
 * Live registry figures, fetched by the visitor's browser after the page has
 * rendered. The prerendered page already carries the figures from its last
 * deploy; this only brings them up to the minute. Every endpoint below answers
 * cross-origin requests, and a failed request changes nothing on the page.
 */

/** Where the figures come from. Swap in a caching mirror without touching a component. */
export type RegistryEndpoints = {
  /** crates.io API root: `GET {crates}/crates?ids[]=a&ids[]=b` */
  crates: string;
  /** npm registry root: `GET {npmRegistry}/<name>/latest` */
  npmRegistry: string;
  /** npm downloads API root: `GET {npmDownloads}/point/last-month/a,b` */
  npmDownloads: string;
};

export const REGISTRY_ENDPOINTS: RegistryEndpoints = {
  crates: "https://crates.io/api/v1",
  npmRegistry: "https://registry.npmjs.org",
  npmDownloads: "https://api.npmjs.org/downloads",
};

/**
 * The packages to look up, under their published names (`packageName`). Pass
 * only names the build verified as the family's own.
 */
export type LiveRegistryRequest = { crates: string[]; npm: string[] };

export type LiveRegistryFacts = {
  crates?: { version: string; downloads: number };
  npm?: { version: string; lastMonth: number };
  /** The repository's latest GitHub release: the version of a tool that ships from Git only. */
  release?: { version: string } | null;
};

/** Parsed JSON, or null when the request failed or did not answer with 2xx. */
async function json(url: string, options: Pick<RequestInit, "cache"> = {}): Promise<unknown> {
  try {
    const response = await fetch(url, { headers: { accept: "application/json" }, ...options });
    if (!response.ok) return null;
    const data: unknown = await response.json();
    return data;
  } catch {
    return null;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function textAt(record: Record<string, unknown>, key: string): string | undefined {
  const value = record[key];
  return typeof value === "string" ? value : undefined;
}

function countAt(record: Record<string, unknown>, key: string): number | undefined {
  const value = record[key];
  return typeof value === "number" ? value : undefined;
}

async function liveCrates(names: string[], root: string) {
  const facts: Record<string, NonNullable<LiveRegistryFacts["crates"]>> = {};
  if (names.length === 0) return facts;
  // One request for every crate: crates.io asks clients to keep their request rate low.
  const query = names.map((name) => `ids[]=${encodeURIComponent(name)}`).join("&");
  const answer = await json(`${root}/crates?${query}&per_page=${names.length}`);
  const crates =
    isRecord(answer) && Array.isArray(answer.crates) ? (answer.crates as unknown[]) : [];
  for (const crate of crates) {
    if (!isRecord(crate)) continue;
    const id = textAt(crate, "id");
    const version = textAt(crate, "max_stable_version") ?? textAt(crate, "max_version");
    const downloads = countAt(crate, "downloads");
    if (id !== undefined && version !== undefined && downloads !== undefined) {
      facts[id] = { version, downloads };
    }
  }
  return facts;
}

/**
 * The downloads requests for `names`: one bulk request for the unscoped names,
 * and one of its own for each scoped package ("@ferriki/core"), which the bulk
 * endpoint does not take.
 */
function downloadsRequests(names: string[]): string[][] {
  const unscoped = names.filter((name) => !name.startsWith("@"));
  const scoped = names.filter((name) => name.startsWith("@")).map((name) => [name]);
  return unscoped.length > 0 ? [unscoped, ...scoped] : scoped;
}

/** A name in a downloads path: a scoped one as npm spells it ("@scope/name"), any other encoded. */
function downloadsPathName(name: string): string {
  return name.startsWith("@") ? name : encodeURIComponent(name);
}

/** Last-month downloads from one answer: a map for several names, a single point for one. */
function downloadsIn(points: unknown, names: string[]): Partial<Record<string, number>> {
  const downloads: Partial<Record<string, number>> = {};
  if (!isRecord(points)) return downloads;
  for (const name of names) {
    const point = names.length === 1 ? points : points[name];
    const count = isRecord(point) ? countAt(point, "downloads") : undefined;
    if (count !== undefined) downloads[name] = count;
  }
  return downloads;
}

/** Last-month downloads by package name. */
async function monthlyDownloads(
  names: string[],
  root: string,
): Promise<Partial<Record<string, number>>> {
  const requests = downloadsRequests(names);
  const answers = await Promise.all(
    requests.map(async (request) =>
      json(`${root}/point/last-month/${request.map((name) => downloadsPathName(name)).join(",")}`),
    ),
  );
  const downloads: Partial<Record<string, number>> = {};
  for (const [index, request] of requests.entries()) {
    Object.assign(downloads, downloadsIn(answers[index], request));
  }
  return downloads;
}

async function liveNpm(names: string[], endpoints: RegistryEndpoints) {
  const facts: Record<string, NonNullable<LiveRegistryFacts["npm"]>> = {};
  if (names.length === 0) return facts;
  const downloads = await monthlyDownloads(names, endpoints.npmDownloads);
  const latest = await Promise.all(
    names.map(async (name) => json(`${endpoints.npmRegistry}/${encodeURIComponent(name)}/latest`)),
  );
  for (const [index, name] of names.entries()) {
    const answer = latest[index];
    const version = isRecord(answer) ? textAt(answer, "version") : undefined;
    const lastMonth = downloads[name];
    if (version !== undefined && lastMonth !== undefined) facts[name] = { version, lastMonth };
  }
  return facts;
}

/**
 * Fetches the current figures for the requested packages, keyed by package
 * name. Resolves with whatever answered; a registry that did not answer simply
 * leaves its packages out, so the caller keeps the values it already shows.
 */
export async function fetchLiveRegistry(
  request: LiveRegistryRequest,
  endpoints: RegistryEndpoints = REGISTRY_ENDPOINTS,
): Promise<Record<string, LiveRegistryFacts>> {
  const [crates, npm] = await Promise.all([
    liveCrates(request.crates, endpoints.crates),
    liveNpm(request.npm, endpoints),
  ]);
  const facts: Record<string, LiveRegistryFacts> = {};
  for (const [name, value] of Object.entries(crates)) facts[name] = { crates: value };
  for (const [name, value] of Object.entries(npm)) facts[name] = { ...facts[name], npm: value };
  return facts;
}

/*
 * What a page shows about a member's releases: the build-time snapshot, with
 * whatever answered live on top, and the registry entry's fallback version
 * last. `RegistryFacts` provides it to components; the policy lives here.
 */

/** True when a member has a real TypeScript/Node adapter on npm, not just a held name. */
function hasAdapter(
  stat: null | RegistryStat | undefined,
): stat is { npm: NonNullable<RegistryStat["npm"]> } & RegistryStat {
  return stat?.npm != null && stat.npm.placeholder !== true;
}

/** One member in a build-time snapshot, as `ferramenta.dev`'s stats script writes it. */
export type RegistryStat = {
  crates: { version: string; downloads: number } | null;
  /** `placeholder` marks a name held on npm with nothing behind it yet. */
  npm: { version: string; lastMonth: number; placeholder?: boolean } | null;
  /** The repository's latest GitHub release, when it has one. */
  release?: { version: string } | null;
  /** When GitHub last answered for this member, including an absent release. */
  releaseObservedAt?: string;
};

/**
 * The build-time snapshot, keyed by member name. Only packages the build
 * verified as the family's own belong in it: the live request is derived from
 * it, so a same-named package someone else published never reaches the page.
 */
export type RegistrySnapshot = Record<string, null | RegistryStat | undefined>;

/** What a page shows about a member's releases. */
export type ToolFacts = {
  /** Live when the registries answered, else the snapshot, else the registry entry's fallback. */
  version: string;
  /** All-time crates.io downloads; 0 when the member has no crate. */
  crateDownloads: number;
  onCrates: boolean;
  /** Has a TypeScript/Node adapter on npm. */
  adapter: boolean;
};

/**
 * The packages worth asking for live, under their published names: every
 * verified crate, and npm only for a member without one — the crate's version
 * is the one shown, so asking npm for it too would be a request whose answer
 * never reaches the page.
 */
export function liveRequestFor(snapshot: RegistrySnapshot): LiveRegistryRequest {
  return {
    crates: family
      .filter((tool) => snapshot[tool.name]?.crates != null)
      .map((tool) => packageName(tool, "crates")),
    npm: family
      .filter((tool) => snapshot[tool.name]?.crates == null && hasAdapter(snapshot[tool.name]))
      .map((tool) => packageName(tool, "npm")),
  };
}

/** Facts keyed by package name, regrouped under the members that publish them. */
function byMember(
  packages: Partial<Record<string, LiveRegistryFacts>>,
): Record<string, LiveRegistryFacts> {
  const facts: Record<string, LiveRegistryFacts> = {};
  for (const tool of family) {
    const member: LiveRegistryFacts = {};
    const crates = packages[packageName(tool, "crates")]?.crates;
    const npm = packages[packageName(tool, "npm")]?.npm;
    if (crates !== undefined) member.crates = crates;
    if (npm !== undefined) member.npm = npm;
    if (Object.keys(member).length > 0) facts[tool.name] = member;
  }
  return facts;
}

/** A snapshot entry made from live facts alone, for a site that has no snapshot. */
function statFromLive(live: LiveRegistryFacts): null | RegistryStat {
  if (live.crates === undefined && live.npm === undefined && live.release === undefined)
    return null;
  return { crates: live.crates ?? null, npm: live.npm ?? null, release: live.release ?? null };
}

/**
 * The version a member shows: the crate's when there is one, else the npm
 * adapter's, else — for a Git-only member — its latest GitHub release. The
 * registry's own value is the last resort.
 */
function shippedVersion(
  tool: FamilyTool,
  registry: { version: string } | null,
  release: { version: string } | null | undefined,
): string {
  return (registry ?? release)?.version ?? tool.version;
}

/**
 * The facts for one member, from a snapshot and whatever answered live. With
 * a snapshot entry, live values only refresh what the build verified; without
 * one, the live facts stand on their own (the metrics service filters by owner).
 */
export function toolFacts(
  tool: FamilyTool,
  snapshotStat: null | RegistryStat | undefined,
  live: LiveRegistryFacts = {},
): ToolFacts {
  const stat = snapshotStat ?? statFromLive(live);
  const crates = stat?.crates == null ? null : { ...stat.crates, ...live.crates };
  const npm = hasAdapter(stat) ? { ...stat.npm, ...live.npm } : null;
  return {
    version: shippedVersion(
      tool,
      crates ?? npm,
      live.release === undefined ? stat?.release : live.release,
    ),
    crateDownloads: crates === null ? 0 : crates.downloads,
    onCrates: crates !== null,
    adapter: npm !== null,
  };
}

/*
 * The workshop's metrics service (github.com/sebastian-software/oss-metrics):
 * one cached, CORS-open document with every project of the organization,
 * filtered by owner at the source, so a same-named package someone else
 * published cannot appear. One request instead of one per registry, and it
 * needs no snapshot, so a sibling site gets live figures too.
 */
export const METRICS_URL = "https://metrics.sebastian-software.com/v1/metrics.json";

export type FamilyMetrics = {
  /** Generation time lets snapshot-backed pages reject an older cached response. */
  generatedAt: string | undefined;
  facts: Record<string, LiveRegistryFacts>;
  /** Which registries the service answered for; the rest need a direct request. */
  answered: { crates: boolean; npm: boolean; releases?: boolean };
  legacyReleases?: boolean;
};

function metricsEntry(section: unknown, name: string): Record<string, unknown> {
  const entry = isRecord(section) ? section[name] : undefined;
  return isRecord(entry) ? entry : {};
}

/**
 * A member's crate and npm package from the metrics document, as live facts.
 * The document keys packages by their published names and repositories by
 * their own; a member's repository carries its `name`.
 */
function metricsFacts(doc: Record<string, unknown>, tool: FamilyTool): LiveRegistryFacts {
  const crate = metricsEntry(doc.crates, packageName(tool, "crates"));
  const pkg = metricsEntry(doc.npm, packageName(tool, "npm"));
  const facts: LiveRegistryFacts = {};
  const version = textAt(crate, "version");
  const downloads = countAt(crate, "downloads");
  if (version !== undefined && downloads !== undefined) facts.crates = { version, downloads };
  const npmVersion = textAt(pkg, "version");
  const lastMonth = countAt(pkg, "monthlyDownloads");
  if (npmVersion !== undefined && lastMonth !== undefined) {
    facts.npm = { version: npmVersion, lastMonth };
  }
  const repo = metricsEntry(doc.github, tool.name);
  const release = isRecord(repo.release) ? textAt(repo.release, "version") : undefined;
  if (release !== undefined) facts.release = { version: release };
  else if (repo.release === null) facts.release = null;
  return facts;
}

/** The family's facts from the metrics document, or null when it did not answer usefully. */
export async function fetchFamilyMetrics(url: string = METRICS_URL): Promise<FamilyMetrics | null> {
  const doc = await json(url, { cache: "no-cache" });
  if (!isRecord(doc) || doc.schema !== 1 || !isRecord(doc.sources)) return null;
  const facts: Record<string, LiveRegistryFacts> = {};
  for (const tool of family) {
    const member = metricsFacts(doc, tool);
    if (Object.keys(member).length > 0) facts[tool.name] = member;
  }
  return {
    generatedAt: textAt(doc, "generatedAt"),
    facts,
    answered: {
      crates: doc.sources.crates === "ok",
      npm: doc.sources.npm === "ok",
      releases: doc.sources.releases === "ok",
    },
    legacyReleases: doc.sources.releases === undefined,
  };
}

export type FamilyFactsOptions = {
  /** The metrics document; `false` skips it and asks the registries directly. */
  metrics?: false | string;
  /** Ignore metrics older than the build-time snapshot. */
  snapshotGeneratedAt?: string;
  /** The registries asked directly for what the metrics service did not answer. */
  endpoints?: RegistryEndpoints;
};

/**
 * Live facts for the family: the metrics service first; for a registry it did
 * not answer (down, or not deployed yet), the registries directly, for the
 * packages the snapshot verified. Whatever answers nowhere keeps its build value.
 */
export async function fetchFamilyFacts(
  snapshot: RegistrySnapshot,
  {
    endpoints = REGISTRY_ENDPOINTS,
    metrics = METRICS_URL,
    snapshotGeneratedAt,
  }: FamilyFactsOptions = {},
): Promise<Record<string, LiveRegistryFacts>> {
  const fetchedMetrics = metrics === false ? null : await fetchFamilyMetrics(metrics);
  const fromMetrics = isMetricsFreshEnough(fetchedMetrics, snapshotGeneratedAt)
    ? fetchedMetrics
    : null;
  const direct = unanswered(liveRequestFor(snapshot), fromMetrics);
  const fromRegistries =
    direct.crates.length + direct.npm.length > 0
      ? byMember(await fetchLiveRegistry(direct, endpoints))
      : {};
  return mergeReleaseFacts(
    mergeFacts(fromMetrics?.facts ?? {}, fromRegistries),
    fetchedMetrics,
    snapshot,
    snapshotGeneratedAt,
  );
}

function isMetricsFreshEnough(
  metrics: FamilyMetrics | null,
  snapshotGeneratedAt: string | undefined,
): boolean {
  if (snapshotGeneratedAt === undefined) return true;
  if (metrics === null) return false;
  const snapshotTime = Date.parse(snapshotGeneratedAt);
  const metricsTime = Date.parse(metrics.generatedAt ?? "");
  return (
    Number.isFinite(snapshotTime) && Number.isFinite(metricsTime) && metricsTime >= snapshotTime
  );
}

/** What still needs a direct registry request: the registries the metrics service did not answer. */
function unanswered(
  request: LiveRegistryRequest,
  metrics: FamilyMetrics | null,
): LiveRegistryRequest {
  return {
    crates: metrics?.answered.crates === true ? [] : request.crates,
    npm: metrics?.answered.npm === true ? [] : request.npm,
  };
}

function mergeFacts(
  base: Record<string, LiveRegistryFacts>,
  extra: Record<string, LiveRegistryFacts>,
): Record<string, LiveRegistryFacts> {
  const facts = { ...base };
  for (const [name, value] of Object.entries(extra)) facts[name] = { ...facts[name], ...value };
  return facts;
}

/** `fetchFamilyFacts` after hydration: empty during prerender and until something answers. */
export function useFamilyFacts(
  snapshot: RegistrySnapshot,
  options: FamilyFactsOptions = {},
): Record<string, LiveRegistryFacts> {
  const [facts, setFacts] = useState<Record<string, LiveRegistryFacts>>({});
  const key = JSON.stringify([snapshot, options]);
  useEffect(() => {
    let current = true;
    void fetchFamilyFacts(snapshot, options).then((live) => {
      if (current) setFacts(live);
    });
    return () => {
      current = false;
    };
    // Keyed on the inputs' value: the objects themselves may be new on every render.
    // oxlint-disable-next-line react-hooks/exhaustive-deps -- `key` is their serialized value
  }, [key]);
  return facts;
}
