import { type ReactNode } from "react";
import { type MonoBarRow } from "./MonoChart.js";
import { type MonoMagazineHeroProps } from "./MonoHero.js";
import { type MonoChapterProps } from "./MonoMagazine.js";
type Choice = {
    value: string;
    label: string;
};
export type MonoDemoProps = {
    label: string;
    inputLabel?: string;
    outputLabel?: string;
    examples: ReadonlyArray<{
        input: string;
        output: ReactNode;
        explanation?: ReactNode;
    } & Choice>;
};
/** Switch a source and its rendered result together. Input is always literal text. */
export declare function MonoDemo({ label, inputLabel, outputLabel, examples, }: MonoDemoProps): import("react").JSX.Element | null;
type ComparisonSide = {
    label: string;
    meta?: ReactNode;
    content: ReactNode;
};
export type MonoCompareProps = {
    label: string;
    before: ComparisonSide;
    after: ComparisonSide;
};
/** Keep both specimens available in static HTML. A single view gives long samples more room. */
export declare function MonoCompare({ label, before, after }: MonoCompareProps): import("react").JSX.Element;
export type MonoInstallProps = {
    label?: string;
    commands: ReadonlyArray<{
        command: string;
        note?: ReactNode;
    } & Choice>;
};
export declare function MonoInstall({ label, commands }: MonoInstallProps): import("react").JSX.Element | null;
export type MonoBenchmarkProps = {
    title: string;
    description: ReactNode;
    conditions: ReactNode;
    source?: ReactNode;
    tasks: ReadonlyArray<{
        rows: MonoBarRow[];
    } & Choice>;
    scale?: number;
    ticks?: number[];
};
/** Each workload supplies relative elapsed times, with the reference at 1×. */
export declare function MonoBenchmark({ title, description, conditions, source, tasks, scale, ticks, }: MonoBenchmarkProps): import("react").JSX.Element | null;
export type MonoProductPageProps = {
    hero: {
        pitch: ReactNode;
    } & Omit<MonoMagazineHeroProps, "actions" | "children" | "picker">;
    guide: string;
    links?: ReactNode;
    install: {
        /** Shown after the command and before the guide links, such as the smallest working call. */
        after?: ReactNode;
    } & Pick<MonoChapterProps, "align" | "bridge" | "label" | "lead" | "title" | "tone"> & Pick<MonoInstallProps, "commands">;
    /** One closing line after the installation, set large, with the way into the guide. */
    close?: {
        line: ReactNode;
        text?: ReactNode;
    };
    children: ReactNode;
};
/** A shared opening and installation chapter around each engine's own story. */
export declare function MonoProductPage({ hero, guide, install, close, children, links, }: MonoProductPageProps): import("react").JSX.Element;
export {};
