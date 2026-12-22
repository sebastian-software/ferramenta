import { type ReactNode } from "react";
import type { Identity } from "./identity.js";
export declare function MonoMagazine({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export type MonoSpreadProps = {
    children: ReactNode;
    layout?: "balanced" | "leading" | "trailing";
    announce?: boolean;
};
export declare function MonoSpread({ children, layout, announce }: MonoSpreadProps): import("react").JSX.Element;
export declare function MonoActions({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function MonoDisclosure({ summary, children }: {
    summary: ReactNode;
    children: ReactNode;
}): import("react").JSX.Element;
export type MonoPhotoSource = {
    src: string;
    small: string;
};
export type MonoPhotographProps = {
    alt: string;
    placement?: "opening" | "side" | "wide";
} & MonoPhotoSource;
export declare function MonoPhotograph({ src, small, alt, placement }: MonoPhotographProps): import("react").JSX.Element;
export type MonoChapterProps = {
    /** The chapter's photograph beside its heading; it runs to the window edge on its side. */
    photo?: {
        alt: string;
        position: "left" | "right";
    } & MonoPhotoSource;
    id: string;
    /** A short name for the chapter, without a number. */
    label: string;
    title: ReactNode;
    lead?: ReactNode;
    /** One sentence in italics that carries the reader over from the previous chapter. */
    bridge?: ReactNode;
    /**
     * Kept for existing pages: `end` renders as `start`. Every chapter head has
     * its heading on the left, so headings share one edge down the page.
     */
    align?: "end" | "start";
    /**
     * The chapter's ground. `steel` lays it on a pale brushed plate to change the
     * pace without inverting the page. `graphite` is kept for existing pages and
     * renders as `steel`; `sheet` renders on paper: sheets lift specimens, not chapters.
     */
    tone?: "graphite" | "paper" | "sheet" | "steel";
    children: ReactNode;
};
export declare function MonoChapter({ id, label, title, lead, bridge, photo, tone, children, }: MonoChapterProps): import("react").JSX.Element;
export type MonoProductIconProps = {
    product: Identity;
    size?: number;
};
export declare function MonoProductIcon({ product, size }: MonoProductIconProps): import("react").JSX.Element;
export type MonoToolPickerProps = {
    label: string;
    products: readonly Identity[];
    value: Identity;
    onChange: (product: Identity, pointer: boolean) => void;
};
export declare function MonoToolPicker({ label, products, value, onChange }: MonoToolPickerProps): import("react").JSX.Element;
export type MonoExampleSwitchProps = {
    label: string;
    examples: ReadonlyArray<{
        label: string;
        value: string;
        content: ReactNode;
    }>;
};
export declare function MonoExampleSwitch({ label, examples }: MonoExampleSwitchProps): import("react").JSX.Element | null;
type ImageSide = {
    src: string;
    label: string;
};
export type MonoImageCompareProps = {
    alt: string;
    left: ImageSide;
    right: ImageSide;
    width: number;
    height: number;
};
/** Compare registered images with the same dimensions, including by keyboard. */
export declare function MonoImageCompare({ alt, left, right, width, height }: MonoImageCompareProps): import("react").JSX.Element;
export {};
