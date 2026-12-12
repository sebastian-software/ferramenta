import { type FamilyTool } from "./family.js";
import { type Identity } from "./identity.js";
export declare const catalog: FamilyTool[];
export declare function identity(tool: FamilyTool): Identity;
export declare function Destinations({ tool, href }: {
    tool: FamilyTool;
    href: string;
}): import("react").JSX.Element;
export declare function MonoFamilyShowcase(): import("react").JSX.Element;
