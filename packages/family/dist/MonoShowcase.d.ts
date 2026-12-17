import { type FamilyTool } from "./family.js";
import { type Identity } from "./identity.js";
import { type MonoBannerSource } from "./MonoHero.js";
import { type MonoPhotoSource } from "./MonoMagazine.js";
export declare const catalog: FamilyTool[];
export declare function identity(tool: FamilyTool): Identity;
export declare function Destinations({ tool, href }: {
    tool: FamilyTool;
    href: string;
}): import("react").JSX.Element;
type Portrait = {
    alt: string;
    banner?: MonoBannerSource;
} & MonoPhotoSource;
/** Keep raster imports in the bundler entry so Node consumers can still load Monografie. */
export declare function MonoFamilyShowcase({ photos }: {
    photos?: Partial<Record<Identity, Portrait>>;
}): import("react").JSX.Element;
export {};
