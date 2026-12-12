import { useState } from "react";

import { displayName, familyTiers, type FamilyTool, toolHref, WORKSHOP } from "./family.js";
import { hasIdentity, type Identity } from "./identity.js";
import { MonoMagazineHero, MonoToolPicker } from "./MonoMagazine.js";
import { MonoAction } from "./MonoParts.js";

export const catalog = [...familyTiers().engines].sort(
  (a, b) => (a.editorial?.order ?? 99) - (b.editorial?.order ?? 99),
);

export function identity(tool: FamilyTool): Identity {
  if (!hasIdentity(tool.name)) throw new Error(`Missing identity: ${tool.name}`);
  return tool.name;
}

export function Destinations({ tool, href }: { tool: FamilyTool; href: string }) {
  return (
    <>
      <MonoAction primary href={href}>
        Explore {displayName(tool)} ↗
      </MonoAction>
      {href !== tool.repo && <a href={tool.repo}>GitHub ↗</a>}
    </>
  );
}

export function MonoFamilyShowcase() {
  const [product, select] = useState<Identity>("ferramenta");
  const tool = catalog.find((item) => item.name === product);
  const title = displayName(product);
  return (
    <MonoMagazineHero
      product={product}
      instrumentLabel={
        tool
          ? `${title} instrument for ${tool.job}`
          : "Ferramenta’s precision register with independent tools on one rail"
      }
      kicker={tool ? `${tool.what} · ${tool.status}` : `Open source by ${WORKSHOP.name}`}
      title={title}
      subtitle={tool?.editorial?.subtitle ?? "Independent Rust engines for developer tools."}
      actions={
        tool ? (
          <Destinations tool={tool} href={toolHref(tool)} />
        ) : (
          <>
            <MonoAction primary href="#engines">
              Explore {catalog.length} engines
            </MonoAction>
            <a href="#approach">Our approach ↓</a>
          </>
        )
      }
      picker={
        <MonoToolPicker
          label="Preview a tool"
          products={["ferramenta", ...catalog.map((item) => identity(item))]}
          value={product}
          onChange={(next, pointer) => {
            select(next);
            if (pointer) globalThis.scrollTo({ top: 0, behavior: "instant" });
          }}
        />
      }
    >
      {tool?.does ??
        "Building an editor, a documentation site or a translation tool? Choose the engine for the job. Each has its own releases, tests and documentation."}
    </MonoMagazineHero>
  );
}
