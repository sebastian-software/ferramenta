import { useState } from "react";

import { displayName, familyTiers, type FamilyTool, toolHref, WORKSHOP } from "./family.js";
import { hasIdentity, type Identity } from "./identity.ts";
import { type MonoBannerSource, MonoMagazineHero } from "./MonoHero.tsx";
import { type MonoPhotoSource, MonoToolPicker } from "./MonoMagazine.tsx";
import { MonoAction } from "./MonoParts.tsx";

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
        Explore {displayName(tool)}&nbsp;↗
      </MonoAction>
      {href !== tool.repo && <a href={tool.repo}>GitHub&nbsp;↗</a>}
    </>
  );
}

type Portrait = { alt: string; banner?: MonoBannerSource } & MonoPhotoSource;

function instrumentLabel(photo: Portrait | undefined, tool: FamilyTool | undefined) {
  if (photo) return photo.alt;
  return tool
    ? `${displayName(tool)} instrument for ${tool.job}`
    : "Ferramenta’s precision register with independent tools on one rail";
}

function preview(tool: FamilyTool | undefined) {
  return (
    tool?.editorial?.preview ??
    tool?.does ??
    "What would make your tools feel faster? A Markdown preview that keeps up as you type, or a build that skips whole folders? Pick an engine to see how it works. Each one stands on its own."
  );
}

/** Keep raster imports in the bundler entry so Node consumers can still load Monografie. */
export function MonoFamilyShowcase({ photos }: { photos?: Partial<Record<Identity, Portrait>> }) {
  const [product, select] = useState<Identity>("ferramenta");
  const tool = catalog.find((item) => item.name === product);
  const title = displayName(product);
  const photo = photos?.[product];
  return (
    <MonoMagazineHero
      product={product}
      {...(photo && { photo })}
      {...(photo?.banner && { banner: photo.banner })}
      instrumentLabel={instrumentLabel(photo, tool)}
      kicker={tool ? `${tool.what} · ${tool.status}` : `Open source by ${WORKSHOP.name}`}
      title={title}
      subtitle={tool?.editorial?.subtitle ?? "Rust engines for the work behind every edit."}
      actions={
        tool ? (
          <Destinations tool={tool} href={toolHref(tool)} />
        ) : (
          <>
            <MonoAction primary href="#engines">
              Explore {catalog.length} engines
            </MonoAction>
            <a href="#approach">Our approach&nbsp;↓</a>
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
      {preview(tool)}
    </MonoMagazineHero>
  );
}
