import type { ReactNode } from "react";
import type { Identity } from "./identity.js";
import { type MonoPhotoSource } from "./MonoMagazine.js";
/**
 * The opening photograph recomposed as a 21:9 banner: the instrument in the
 * right half, a calm washed-out left side that carries the headline. Encoded
 * at 2880 and 1280 pixels wide.
 */
export type MonoBannerSource = MonoPhotoSource;
export type MonoHeroFigure = {
    value: ReactNode;
    label: string;
    /** The chapter that proves the figure. */
    href: string;
};
export type MonoMagazineHeroProps = {
    photo?: MonoPhotoSource;
    /** The banner version of the photograph. Without it the photograph fades in from the right. */
    banner?: MonoBannerSource;
    product: Identity;
    instrumentLabel: string;
    title: string;
    subtitle: ReactNode;
    children: ReactNode;
    kicker?: ReactNode;
    picker?: ReactNode;
    actions?: ReactNode;
    /** Up to four proven figures in a row below the banner, each leading to its chapter. */
    figures?: readonly MonoHeroFigure[];
};
/** The opening: a photograph as a banner, or the member's instrument as a plate above the title. */
export declare function MonoMagazineHero({ product, photo, ...props }: MonoMagazineHeroProps): import("react").JSX.Element;
