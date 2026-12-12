import { type ReactNode } from "react";
import { type FamilyTool } from "./family.js";
import { type Identity } from "./identity.js";
export type MonoEngineCatalogProps = {
    /** Where each engine leads; its own site, else its repository. */
    hrefFor?: (tool: FamilyTool) => string;
    collapsible?: boolean;
};
/** Every engine in the registry, in editorial order, on plates or in a compact list. */
export declare function MonoEngineCatalog({ hrefFor, collapsible, }: MonoEngineCatalogProps): import("react").JSX.Element;
/** The applications, each on a light card under its own logo, in its own colors. */
export declare function MonoApplications({ engine }?: {
    engine?: Identity;
}): import("react").JSX.Element | null;
/** The workshop's two brands, unchanged, on a light ground. */
export declare function MonoWorkshop({ children }: {
    children?: ReactNode;
}): import("react").JSX.Element;
