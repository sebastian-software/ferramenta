// cspell:words ferrigura ferrisma ferrolink
import type { IDENTITIES } from "../identity.js";
import type { MonoPhotoSource } from "../MonoMagazine.js";

import { opening as ferralk } from "./ferralk.js";
import { opening as ferramenta } from "./ferramenta.js";
import { opening as ferrigura } from "./ferrigura.js";
import { opening as ferriki } from "./ferriki.js";
import { opening as ferrisma } from "./ferrisma.js";
import { opening as ferrocat } from "./ferrocat.js";
import { opening as ferrolex } from "./ferrolex.js";
import { opening as ferrolink } from "./ferrolink.js";
import { opening as ferromark } from "./ferromark.js";
import { opening as ferroni } from "./ferroni.js";
import { opening as ferrugo } from "./ferrugo.js";

/** Only the family picker needs every portrait. Product sites import their own entry. */
export const portraits = {
  ferralk,
  ferramenta,
  ferrigura,
  ferriki,
  ferrisma,
  ferrocat,
  ferrolex,
  ferrolink,
  ferrugo,
  ferroni: {
    ...ferroni,
    alt: "An optical reader marks matches on a moving strip of printed text.",
  },
  ferromark: {
    ...ferromark,
    alt: "A rotating cylinder of metal type prints the heading “Field Notes”.",
  },
} satisfies Record<(typeof IDENTITIES)[number], { alt: string } & MonoPhotoSource>;
