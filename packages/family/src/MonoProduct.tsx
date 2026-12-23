import { type ReactNode, useState } from "react";

import { MonoBarChart, type MonoBarRow, MonoTableView, useChoice } from "./MonoChart.tsx";
import { MonoMagazineHero, type MonoMagazineHeroProps } from "./MonoHero.tsx";
import { MonoActions, MonoChapter, type MonoChapterProps, MonoMagazine } from "./MonoMagazine.tsx";
import { MonoAction } from "./MonoParts.tsx";
import { MonoTableViewport } from "./MonoReading.tsx";
import { MonoFacing, MonoSheet } from "./MonoSpecimens.tsx";

type Choice = { value: string; label: string };

export type MonoDemoProps = {
  label: string;
  inputLabel?: string;
  outputLabel?: string;
  examples: ReadonlyArray<{ input: string; output: ReactNode; explanation?: ReactNode } & Choice>;
};

/** Switch a source and its rendered result together. Input is always literal text. */
export function MonoDemo({
  label,
  inputLabel = "Input",
  outputLabel = "Result",
  examples,
}: MonoDemoProps) {
  const { current, controls } = useChoice(label, examples);
  if (current === undefined) return null;
  return (
    <div className="mono-demo">
      {controls}
      <div aria-live="polite" aria-atomic="true">
        <MonoFacing flow>
          <MonoSheet label={inputLabel}>
            <pre>
              <code>{current.input}</code>
            </pre>
          </MonoSheet>
          <MonoSheet label={outputLabel}>{current.output}</MonoSheet>
        </MonoFacing>
        {current.explanation}
      </div>
    </div>
  );
}

type ComparisonSide = { label: string; meta?: ReactNode; content: ReactNode };
export type MonoCompareProps = { label: string; before: ComparisonSide; after: ComparisonSide };

/** Keep both specimens available in static HTML. A single view gives long samples more room. */
export function MonoCompare({ label, before, after }: MonoCompareProps) {
  const { current, controls } = useChoice(label, [
    { value: "both", label: "Both" },
    { value: "before", label: before.label },
    { value: "after", label: after.label },
  ]);
  return (
    <div className="mono-compare">
      {controls}
      <MonoFacing data-view={current?.value} aria-live="polite">
        {current?.value !== "after" && (
          <MonoSheet label={before.label} meta={before.meta}>
            {before.content}
          </MonoSheet>
        )}
        {current?.value !== "before" && (
          <MonoSheet label={after.label} meta={after.meta}>
            {after.content}
          </MonoSheet>
        )}
      </MonoFacing>
    </div>
  );
}

function Command({ command }: { command: string }) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setStatus("Copied");
    } catch {
      setStatus("Select the command and copy it manually.");
    }
  }
  return (
    <div className="mono-command">
      <code>{command}</code>
      <button
        type="button"
        onClick={() => {
          void copy();
        }}
      >
        Copy command
      </button>
      <span role="status">{status}</span>
    </div>
  );
}

export type MonoInstallProps = {
  label?: string;
  commands: ReadonlyArray<{ command: string; note?: ReactNode } & Choice>;
};

export function MonoInstall({ label = "Installation command", commands }: MonoInstallProps) {
  const { current, controls } = useChoice(label, commands);
  if (current === undefined) return null;
  return (
    <div className="mono-install">
      {controls}
      <Command key={current.command} command={current.command} />
      {current.note != null && <div className="mono-install-note">{current.note}</div>}
    </div>
  );
}

export type MonoBenchmarkProps = {
  title: string;
  description: ReactNode;
  conditions: ReactNode;
  source?: ReactNode;
  tasks: ReadonlyArray<{ rows: MonoBarRow[] } & Choice>;
  scale?: number;
  ticks?: number[];
};

function Figures({ rows }: { rows: MonoBarRow[] }) {
  return (
    <MonoTableView>
      <MonoTableViewport>
        <table className="mono-table">
          <thead>
            <tr>
              <th scope="col">Library</th>
              <th scope="col" className="mono-num">
                Relative time
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <th scope="row">{row.label}</th>
                <td className="mono-num">{row.value.toFixed(2)}×</td>
              </tr>
            ))}
          </tbody>
        </table>
      </MonoTableViewport>
    </MonoTableView>
  );
}

/** Each workload supplies relative elapsed times, with the reference at 1×. */
export function MonoBenchmark({
  title,
  description,
  conditions,
  source,
  tasks,
  scale = 4,
  ticks,
}: MonoBenchmarkProps) {
  const { current, controls } = useChoice("Benchmark task", tasks);
  if (current === undefined) return null;
  return (
    <div className="mono-benchmark">
      <MonoBarChart
        title={title}
        label={`${title}, ${current.label}`}
        description={description}
        toggles={controls}
        rows={current.rows}
        scale={scale}
        ticks={ticks ?? [scale / 4, scale / 2, scale * 0.75, scale]}
        describe={(row, cut) =>
          `${row.label} takes ${row.value.toFixed(2)}× the reference time${cut ? ", past the end of the scale" : ""}.`
        }
        conditions={
          <>
            <h3>How this was measured</h3>
            {conditions}
          </>
        }
        after={
          <>
            {source}
            <Figures rows={current.rows} />
          </>
        }
      />
    </div>
  );
}

export type MonoProductPageProps = {
  hero: { pitch: ReactNode } & Omit<MonoMagazineHeroProps, "actions" | "children" | "picker">;
  guide: string;
  links?: ReactNode;
  install: {
    /** Shown after the command and before the guide links, such as the smallest working call. */
    after?: ReactNode;
  } & Pick<MonoChapterProps, "align" | "bridge" | "label" | "lead" | "title" | "tone"> &
    Pick<MonoInstallProps, "commands">;
  /** Optional closing band rendered after the installation chapter (e.g. MonoEcosystemFinale). */
  finale?: ReactNode;
  /** One closing line after the installation, set large, with the way into the guide. */
  close?: { line: ReactNode; text?: ReactNode };
  children: ReactNode;
};

/** One large italic line after the installation, with the way into the guide. */
function ClosingLine({
  line,
  text,
  guide,
}: { guide: string } & NonNullable<MonoProductPageProps["close"]>) {
  return (
    <section className="mono-close">
      <div className="mono-edition">
        <p className="mono-close-line">{line}</p>
        <div>
          {text != null && <p>{text}</p>}
          <MonoActions>
            <MonoAction primary href={guide}>
              Read the guide
            </MonoAction>
          </MonoActions>
        </div>
      </div>
    </section>
  );
}

/** The installation chapter: the commands and the first call lie on a scraped cast iron surface plate. */
function InstallChapter({
  install,
  guide,
  links,
}: Pick<MonoProductPageProps, "guide" | "install" | "links">) {
  const { commands, label, after, ...chapter } = install;
  return (
    <MonoChapter {...chapter} id="install" label={label}>
      <div className="mono-bench">
        <MonoInstall commands={commands} />
        {after}
      </div>
      {links ?? <a href={guide}>Read the guide&nbsp;→</a>}
    </MonoChapter>
  );
}

/** A shared opening and installation chapter around each engine's own story. */
export function MonoProductPage({
  hero,
  guide,
  install,
  finale,
  close,
  children,
  links,
}: MonoProductPageProps) {
  const { pitch, ...opening } = hero;
  const hasCommands = install.commands.length > 0;
  return (
    <MonoMagazine>
      <MonoMagazineHero
        {...opening}
        actions={
          <>
            <MonoAction primary href={hasCommands ? "#install" : guide}>
              Get started
            </MonoAction>
            {hasCommands && <a href={guide}>Read the guide&nbsp;→</a>}
          </>
        }
      >
        {pitch}
      </MonoMagazineHero>
      {children}
      {hasCommands && <InstallChapter install={install} guide={guide} links={links} />}
      {finale}
      {close !== undefined && <ClosingLine {...close} guide={guide} />}
    </MonoMagazine>
  );
}
