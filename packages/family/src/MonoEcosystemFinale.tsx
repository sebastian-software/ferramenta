import type { ReactNode } from "react";

import type { Identity } from "./identity.ts";

import { displayName, FAMILY_SITE, familyTiers, type FamilyTool, toolHref } from "./family.js";
import * as styles from "./MonoEcosystemFinale.css.ts";
import { MonoApplications, MonoWorkshop } from "./MonoFamily.tsx";
import { MonoChapter } from "./MonoMagazine.tsx";

export type MonoEcosystemFinaleProps = {
  id?: string;
  product: Identity;
  title: ReactNode;
  lead?: ReactNode;
  provenance?: ReactNode;
  applicationsTitle?: string;
  applicationsLead?: string;
  enginesTitle?: string;
  enginesLead?: string;
  workshopTitle?: string;
  workshopLead?: string;
};

function FinaleBlock({
  title,
  lead,
  action,
  children,
}: {
  title: string;
  lead: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={styles.block}>
      <div className={styles.blockHead}>
        <div>
          <h3 className={styles.blockTitle}>{title}</h3>
          <p className={styles.blockLead}>{lead}</p>
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

function SisterEngines({ engines }: { engines: readonly FamilyTool[] }) {
  return (
    <ul className={styles.sisterGrid}>
      {engines.map((engine) => (
        <li key={engine.name}>
          <a href={toolHref(engine)} className={styles.sisterCard}>
            <div className={styles.sisterTop}>
              <strong className={styles.sisterName}>{displayName(engine)}</strong>
              <span className={styles.sisterStatus}>{engine.status}</span>
            </div>
            <span className={styles.sisterJob}>{engine.job}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Warm paper at the end of a Foundry page, where foreign logos keep their own colors. */
export function MonoFinaleBand({ children }: { children: ReactNode }) {
  return <div className={styles.finale}>{children}</div>;
}

/**
 * Complete light-theme closing band uniting provenance, applications powered by
 * the engine, sister Ferramenta engines, and the Sebastian Software / Consulting
 * workshop on their native light ground.
 */
export function MonoEcosystemFinale({
  id = "work",
  product,
  title,
  lead,
  provenance,
  applicationsTitle,
  applicationsLead = "Production developer tools from the same workshop.",
  enginesTitle = "More engines in the Ferramenta family",
  enginesLead = "Focused native Rust & Node.js engines built with the same engineering bar.",
  workshopTitle = "Open-source workshop & consulting",
  workshopLead = "Need help integrating our engines, migrating a pipeline, or building high-throughput Rust & TypeScript tooling?",
}: MonoEcosystemFinaleProps) {
  const tiers = familyTiers(product);
  const hasApplications = tiers.applications.some((app) => app.runsOn?.includes(product) === true);

  return (
    <MonoFinaleBand>
      <MonoChapter id={id} label="Ecosystem & workshop" title={title} lead={lead}>
        {provenance}
        {hasApplications && (
          <FinaleBlock
            title={applicationsTitle ?? `Applications powered by ${displayName(product)}`}
            lead={applicationsLead}
          >
            <MonoApplications engine={product} />
          </FinaleBlock>
        )}
        <FinaleBlock
          title={enginesTitle}
          lead={enginesLead}
          action={
            <a href={FAMILY_SITE} className={styles.allLink}>
              Explore ferramenta.dev ↗
            </a>
          }
        >
          <SisterEngines engines={tiers.engines} />
        </FinaleBlock>
        <FinaleBlock title={workshopTitle} lead={workshopLead}>
          <MonoWorkshop />
        </FinaleBlock>
      </MonoChapter>
    </MonoFinaleBand>
  );
}
