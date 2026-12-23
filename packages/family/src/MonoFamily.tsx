import { type ReactNode, useEffect, useId, useState } from "react";

import {
  displayName,
  type FamilyEditorialNote,
  familyTiers,
  type FamilyTool,
  optionalRunsOnTools,
  plannedRunsOnTools,
  relationsOf,
  runsOnTools,
  STATUS_MEANING,
  toolHref,
  WORKSHOP_REFERENCES,
} from "./family.js";
import { hasIdentity, type Identity } from "./identity.ts";
import { MonoActions, MonoProductIcon, MonoSpread } from "./MonoMagazine.tsx";
import { MonoInfoIcon } from "./MonoParts.tsx";
import { catalog, Destinations, identity } from "./MonoShowcase.tsx";
import { useToolFacts } from "./RegistryFacts.tsx";

/* The family site's overview, on the Monografie page: engines on plates or in a
   compact catalog, the applications on light cards under their own logos, and the
   workshop's two brands. Everything reads the registry; nothing is hardcoded. */

const number = new Intl.NumberFormat("en-US");

const KIND_LABEL = {
  "runs-on": "Runs on",
  "pairs-with": "Pairs with",
  carries: "Used by",
} as const;

function joined(tools: FamilyTool[]): ReactNode[] {
  return tools.flatMap((tool, index) => [
    index === 0 ? "" : index === tools.length - 1 ? " and " : ", ",
    <a key={tool.name} href={toolHref(tool)}>
      {displayName(tool)}
    </a>,
  ]);
}

/** One sentence per kind of relation: "Used by Ferriki and Ardo." */
function Relations({ tool }: { tool: FamilyTool }) {
  const relations = relationsOf(tool);
  const optionalUsers = familyTiers().applications.filter((application) =>
    application.optionalRunsOn?.includes(tool.name),
  );
  if (relations.length === 0 && optionalUsers.length === 0) return null;
  const kinds = (["runs-on", "pairs-with", "carries"] as const)
    .map((kind) => ({
      kind,
      tools: relations
        .filter((relation) => relation.kind === kind)
        .map((relation) => relation.tool),
    }))
    .filter((group) => group.tools.length > 0);
  return (
    <p className="mono-engine-relations">
      {kinds.map((group, index) => (
        <span key={group.kind}>
          {index > 0 && " "}
          {KIND_LABEL[group.kind]} {joined(group.tools)}.
        </span>
      ))}
      {optionalUsers.length > 0 && (
        <span>
          {kinds.length > 0 && " "}Optionally used by {joined(optionalUsers)}.
        </span>
      )}
    </p>
  );
}

function Facts({ tool }: { tool: FamilyTool }) {
  const facts = useToolFacts(tool);
  return (
    <dl className="mono-engine-facts" aria-label={`${displayName(tool)} registry facts`}>
      <div>
        <dt>Version</dt>
        <dd>{facts.version}</dd>
      </div>
      {facts.onCrates && (
        <div>
          <dt>crates.io downloads</dt>
          <dd>{number.format(facts.crateDownloads)}</dd>
        </div>
      )}
    </dl>
  );
}

/** The registry's background notes; folded behind a toggle on narrow screens. */
function EngineNotes({ name, notes }: { name: string; notes: FamilyEditorialNote[] }) {
  const [open, setOpen] = useState(false);
  const notesId = useId();
  return (
    <div className="mono-engine-more" data-open={open ? "" : undefined}>
      <button
        type="button"
        className="mono-note-toggle"
        aria-expanded={open}
        aria-controls={notesId}
        onClick={() => {
          setOpen(!open);
        }}
      >
        <MonoInfoIcon />
        More about {name}
      </button>
      <dl className="mono-engine-notes" id={notesId} aria-label={`About ${name}`}>
        {notes.map((note) => (
          <div key={note.title}>
            <dt>{note.title}</dt>
            <dd>
              {note.body} <a href={note.href}>Source</a>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Engine({ tool, hrefFor }: { tool: FamilyTool; hrefFor: (tool: FamilyTool) => string }) {
  if (!hasIdentity(tool.name)) throw new Error(`Missing identity: ${tool.name}`);
  const name = displayName(tool);
  const href = hrefFor(tool);
  return (
    <article className="mono-engine" id={tool.name} aria-labelledby={`${tool.name}-title`}>
      <a
        id={tool.previousName}
        className="mono-engine-plate"
        href={href}
        tabIndex={-1}
        aria-hidden="true"
      >
        <span className="ferra-instrument" data-product={tool.name} />
      </a>
      <div className="mono-engine-text">
        <h3 id={`${tool.name}-title`}>
          <a href={href}>{name}</a>
          <span className="mono-engine-status" title={STATUS_MEANING[tool.status]}>
            {tool.status}
          </span>
        </h3>
        <p className="mono-engine-subtitle">{tool.editorial?.subtitle ?? tool.what}</p>
        <p>{tool.editorial?.introduction ?? tool.does}</p>
        <Relations tool={tool} />
        <Facts tool={tool} />
        <a className="mono-engine-link" href={href}>
          Explore {name}
          {tool.docs === undefined && " on GitHub"}
        </a>
      </div>
      {tool.editorial !== undefined && <EngineNotes name={name} notes={tool.editorial.notes} />}
    </article>
  );
}

function CatalogEntry({ tool, href }: { tool: FamilyTool; href: string }) {
  return (
    <details className="mono-catalog-entry" id={tool.name} name="engines">
      <summary id={tool.previousName}>
        <MonoProductIcon product={identity(tool)} size={58} />
        <strong>{displayName(tool)}</strong>
        <span>{tool.editorial?.navigation ?? tool.job}</span>
        <span className="mono-engine-status" title={STATUS_MEANING[tool.status]}>
          {tool.status}
        </span>
      </summary>
      <MonoSpread layout="balanced">
        <div>
          <h3>{tool.what}</h3>
          <p>{tool.editorial?.introduction ?? tool.does}</p>
          <Relations tool={tool} />
          <Facts tool={tool} />
          <MonoActions>
            <Destinations tool={tool} href={href} />
          </MonoActions>
        </div>
        <div>
          {tool.editorial?.notes.map((note) => (
            <div key={note.title}>
              <h3>{note.title}</h3>
              <p>
                {note.body} <a href={note.href}>Source&nbsp;↗</a>
              </p>
            </div>
          ))}
        </div>
      </MonoSpread>
    </details>
  );
}

export type MonoEngineCatalogProps = {
  /** Where each engine leads; its own site, else its repository. */
  hrefFor?: (tool: FamilyTool) => string;
  collapsible?: boolean;
};

/** Every engine in the registry, in editorial order, on plates or in a compact list. */
export function MonoEngineCatalog({
  hrefFor = toolHref,
  collapsible = false,
}: MonoEngineCatalogProps) {
  useEffect(() => {
    if (!collapsible) return;
    function reveal() {
      const target = document.getElementById(globalThis.location.hash.slice(1));
      const entry = target?.closest("details.mono-catalog-entry");
      if (entry instanceof HTMLDetailsElement) {
        entry.open = true;
        entry.scrollIntoView();
      }
    }
    reveal();
    globalThis.addEventListener("hashchange", reveal);
    return () => {
      globalThis.removeEventListener("hashchange", reveal);
    };
  }, [collapsible]);
  if (collapsible)
    return (
      <div className="mono-catalog">
        {catalog.map((tool) => (
          <CatalogEntry key={tool.name} tool={tool} href={hrefFor(tool)} />
        ))}
      </div>
    );
  return (
    <div className="mono-engines">
      {catalog.map((tool) => (
        <Engine key={tool.name} tool={tool} hrefFor={hrefFor} />
      ))}
    </div>
  );
}

/** The applications, each on a light card under its own logo, in its own colors. */
export function MonoApplications({ engine }: { engine?: Identity } = {}) {
  const applications = familyTiers().applications.filter(
    (tool) => engine === undefined || tool.runsOn?.includes(engine) === true,
  );
  if (applications.length === 0) return null;
  return (
    <div className="mono-applications" data-filtered={engine}>
      {applications.map((tool) => {
        const engines = runsOnTools(tool);
        const optional = optionalRunsOnTools(tool);
        const planned = plannedRunsOnTools(tool);
        const name = displayName(tool);
        return (
          <article className="mono-application" key={tool.name}>
            <span
              className="mono-application-logo"
              data-brand={tool.name}
              role="img"
              aria-label={name}
            />
            <h3>{name}</h3>
            <p>
              {tool.what}. {tool.does}
            </p>
            {engines.length > 0 && (
              <p className="mono-application-runs">
                Runs on {engines.map((member) => displayName(member)).join(", ")}.
              </p>
            )}
            {optional.length > 0 && (
              <p className="mono-application-runs">Optional integration with {joined(optional)}.</p>
            )}
            {planned.length > 0 && (
              <p className="mono-application-runs">
                Planned: {planned.map((member) => displayName(member)).join(", ")}.
              </p>
            )}
            <a href={toolHref(tool)}>Explore {name}</a>
          </article>
        );
      })}
    </div>
  );
}

/** The workshop's two brands, unchanged, on a light ground. */
export function MonoWorkshop({ children }: { children?: ReactNode }) {
  return (
    <ul className="mono-workshop">
      {WORKSHOP_REFERENCES.map((reference) => (
        <li key={reference.id}>
          <a href={reference.href}>
            <span
              className="ferra-workshop-logo"
              data-brand={reference.id}
              role="img"
              aria-label={reference.name}
            />
            <span>{reference.description}</span>
          </a>
        </li>
      ))}
      {children}
    </ul>
  );
}
