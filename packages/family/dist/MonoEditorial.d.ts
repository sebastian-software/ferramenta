import type { ReactNode } from "react";
import { type MonoPhotoSource } from "./MonoMagazine.js";
export type MonoInterludeProps = {
    alt: string;
} & MonoPhotoSource;
/** A photograph across the whole window between two chapters. */
export declare function MonoInterlude({ src, small, alt }: MonoInterludeProps): import("react").JSX.Element;
export type MonoPhotoSheetProps = {
    photo: {
        alt: string;
    } & MonoPhotoSource;
    /** The side of the photograph the sheet is laid on. */
    side?: "left" | "right";
    label: ReactNode;
    meta?: ReactNode;
    children: ReactNode;
};
/** A specimen laid over the lower edge of a photograph, like a proof on the press bed. */
export declare function MonoPhotoSheet({ photo, side, label, meta, children, }: MonoPhotoSheetProps): import("react").JSX.Element;
export type MonoBesideProps = {
    /** The illustration, such as an image, an SVG or a `MonoSheet` with one; at most 240px high. */
    figure: ReactNode;
    children: ReactNode;
};
/** Text on the left with a small illustration on the right; it follows the text on phones. */
export declare function MonoBeside({ figure, children }: MonoBesideProps): import("react").JSX.Element;
export type MonoAsideProps = {
    label: ReactNode;
    children: ReactNode;
    links?: ReactNode;
};
/** A short note beside the main thread: a label, two or three sentences and a way on. */
export declare function MonoAside({ label, children, links }: MonoAsideProps): import("react").JSX.Element;
/** Two to four `MonoAside` notes in a row; they stack on phones. */
export declare function MonoAsides({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export type MonoFiguresProps = {
    label: string;
    items: ReadonlyArray<{
        value: ReactNode;
        label: string;
        description?: ReactNode;
    }>;
};
/** A row of facts set in large figures. Product sites only: the family page names no figures. */
export declare function MonoFigures({ label, items }: MonoFiguresProps): import("react").JSX.Element;
export type MonoQuestionsProps = {
    items: ReadonlyArray<{
        question: string;
        answer: ReactNode;
    }>;
};
/** Background questions, gathered in one list instead of spread over the chapters. */
export declare function MonoQuestions({ items }: MonoQuestionsProps): import("react").JSX.Element;
