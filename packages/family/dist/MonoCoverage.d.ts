import type { ReactNode } from "react";
type Score = {
    passed: number;
    total: number;
} | null;
export type MonoCoverageProps = {
    caption: ReactNode;
    columns: ReadonlyArray<{
        key: string;
        label: string;
    }>;
    rows: ReadonlyArray<{
        id: string;
        label: string;
        detail?: string;
        own?: boolean;
        scores: Readonly<Record<string, Score>>;
    }>;
    missing?: string;
};
export declare function MonoCoverage({ caption, columns, rows, missing, }: MonoCoverageProps): import("react").JSX.Element;
export {};
