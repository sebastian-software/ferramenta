import type { ReactNode } from "react";
export type MonoFeatureMatrixProps = {
    caption: string;
    exampleLabel: string;
    columns: ReadonlyArray<{
        key: string;
        label: string;
        detail?: string;
        own?: boolean;
    }>;
    rows: ReadonlyArray<{
        id: string;
        label: string;
        example: ReactNode;
        support: Readonly<Partial<Record<string, boolean>>>;
    }>;
};
/** Keep each example beside the results, even on a narrow screen. */
export declare function MonoFeatureMatrix({ caption, exampleLabel, columns, rows, }: MonoFeatureMatrixProps): import("react").JSX.Element;
