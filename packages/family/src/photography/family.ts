// cspell:words ferrigura ferrisma ferrolink
import type { IDENTITIES } from "../identity.ts";
import type { MonoBannerSource } from "../MonoHero.tsx";
import type { MonoPhotoSource } from "../MonoMagazine.tsx";

import { opening as ferralk } from "./ferralk.ts";
import { opening as ferramenta } from "./ferramenta.ts";
import { opening as ferrigura, banner as ferriguraBanner } from "./ferrigura.ts";
import { opening as ferriki, banner as ferrikiBanner } from "./ferriki.ts";
import { opening as ferrisma, banner as ferrismaBanner } from "./ferrisma.ts";
import { opening as ferrocat, banner as ferrocatBanner } from "./ferrocat.ts";
import { opening as ferrolex } from "./ferrolex.ts";
import { opening as ferrolink, banner as ferrolinkBanner } from "./ferrolink.ts";
import { opening as ferromark, banner as ferromarkBanner } from "./ferromark.ts";
import { opening as ferroni, banner as ferroniBanner } from "./ferroni.ts";
import { opening as ferrugo } from "./ferrugo.ts";

/**
 * Only the family picker needs every portrait. Product sites import their own
 * entry. Members with a banner master open on it; the rest darken their
 * opening photograph toward the left.
 */
export const portraits = {
  ferralk,
  ferramenta,
  ferrigura: { ...ferrigura, banner: ferriguraBanner },
  ferriki: { ...ferriki, banner: ferrikiBanner },
  ferrisma: { ...ferrisma, banner: ferrismaBanner },
  ferrocat: { ...ferrocat, banner: ferrocatBanner },
  ferrolex,
  ferrolink: { ...ferrolink, banner: ferrolinkBanner },
  ferrugo,
  ferroni: {
    ...ferroni,
    alt: "An optical reader marks matches on a moving strip of printed text.",
    banner: ferroniBanner,
  },
  ferromark: {
    ...ferromark,
    alt: "A rotating cylinder of metal type prints the heading “Field Notes”.",
    banner: ferromarkBanner,
  },
} satisfies Record<
  (typeof IDENTITIES)[number],
  { alt: string; banner?: MonoBannerSource } & MonoPhotoSource
>;
