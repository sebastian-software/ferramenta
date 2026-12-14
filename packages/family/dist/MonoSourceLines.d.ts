export type MonoSourceLine = {
    tokens: ReadonlyArray<{
        text: string;
        color?: string;
    }>;
};
export type MonoSourceLinesProps = {
    lines: readonly MonoSourceLine[];
    /** One-based line numbers from a diagnostic report. */
    marked?: readonly number[];
};
/** Render tokens as text, including when a sample itself contains HTML. */
export declare function MonoSourceLines({ lines, marked }: MonoSourceLinesProps): import("react").JSX.Element;
