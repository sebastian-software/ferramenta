import { type ComponentPropsWithoutRef, type ReactNode } from "react";
/** Breaks out of the reading column to the wide measure. */
export declare function MonoWide({ className, ...props }: ComponentPropsWithoutRef<"div">): import("react").JSX.Element;
export type MonoFacingProps = {
    /**
     * The first panel becomes the second, such as a source and its rendered
     * output: an arrow between them shows the direction. Leave it off for two
     * views of equal rank, such as light and dark colors.
     */
    flow?: boolean;
} & ComponentPropsWithoutRef<"div">;
/** Two panels of real output side by side, stacked on narrow screens. */
export declare function MonoFacing({ flow, className, children, ...props }: MonoFacingProps): import("react").JSX.Element;
export type MonoSheetProps = {
    label: ReactNode;
    /** A file name or API call, set in the monospace face. */
    meta?: ReactNode;
} & ComponentPropsWithoutRef<"div">;
export declare function MonoSheet({ label, meta, className, children, ...props }: MonoSheetProps): import("react").JSX.Element;
export declare function MonoCaption({ className, ...props }: ComponentPropsWithoutRef<"p">): import("react").JSX.Element;
export declare function MonoCredit({ className, ...props }: ComponentPropsWithoutRef<"p">): import("react").JSX.Element;
export type MonoTerm = {
    term: ReactNode;
    description: ReactNode;
};
export type MonoTermsProps = {
    items: MonoTerm[];
    columns?: 2 | 3 | 4;
    /** Terms in the reading face instead of code names. */
    prose?: boolean;
    className?: string;
};
/** Short terms with a line each: modules, steps, scope. */
export declare function MonoTerms({ items, columns, prose, className }: MonoTermsProps): import("react").JSX.Element;
export type MonoProof = {
    label: ReactNode;
    value: ReactNode;
};
/** Passed checks, each with its count, joined by a dotted leader. */
export declare function MonoProofs({ items, className }: {
    items: MonoProof[];
    className?: string;
}): import("react").JSX.Element;
export type MonoCardsProps = {
    /** three: equal thirds; two: halves; pair: 5 to 6; lead: 7 to 4. */
    layout?: "lead" | "pair" | "three" | "two";
} & ComponentPropsWithoutRef<"div">;
export declare function MonoCards({ layout, className, ...props }: MonoCardsProps): import("react").JSX.Element;
export type MonoCardProps = {
    title: ReactNode;
    /** The API or file the card shows, set in the monospace face. */
    api?: ReactNode;
} & Omit<ComponentPropsWithoutRef<"div">, "title">;
/** A short example under its title; code in it that scrolls sideways is reachable by keyboard. */
export declare function MonoCard({ title, api, className, children, ...props }: MonoCardProps): import("react").JSX.Element;
export declare function MonoVerdict({ className, ...props }: ComponentPropsWithoutRef<"p">): import("react").JSX.Element;
