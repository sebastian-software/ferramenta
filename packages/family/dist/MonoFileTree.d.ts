export type MonoFileEntry = {
    path: string;
    status: string;
    selected?: boolean;
};
export type MonoFileTreeProps = {
    label: string;
    files: readonly MonoFileEntry[];
};
/** Group relative, slash-separated display paths. Callers supply the verdict for each file. */
export declare function MonoFileTree({ label, files }: MonoFileTreeProps): import("react").JSX.Element;
