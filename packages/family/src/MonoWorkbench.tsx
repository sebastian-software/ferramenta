import { type ReactNode, useState, useSyncExternalStore } from "react";

import { MonoWide } from "./MonoSpecimens.tsx";
import * as styles from "./MonoWorkbench.css.ts";

export type MonoWorkbenchTab = {
  id: string;
  label: string;
  meta: string;
  content: ReactNode;
};

export type MonoWorkbenchProps = {
  label?: string;
  tabs: readonly MonoWorkbenchTab[];
  defaultTab?: string;
};

function subscribeHash(onStoreChange: () => void) {
  globalThis.addEventListener("hashchange", onStoreChange);
  return () => {
    globalThis.removeEventListener("hashchange", onStoreChange);
  };
}

const getHashSnapshot = () =>
  "location" in globalThis ? globalThis.location.hash.replace(/^#/, "") : "";

const getServerHashSnapshot = () => "";

/** Tabbed Foundry workbench with URL hash synchronization (#tab-id). */
export function MonoWorkbench({ label = "Capabilities", tabs, defaultTab }: MonoWorkbenchProps) {
  const hash = useSyncExternalStore(subscribeHash, getHashSnapshot, getServerHashSnapshot);
  const [selected, setSelected] = useState<{ hash: string; id: string } | null>(null);
  const hashTab = tabs.find((tab) => tab.id === hash)?.id;
  const fallback = defaultTab ?? tabs.at(0)?.id ?? "";
  const active = selected !== null && selected.hash === hash ? selected.id : (hashTab ?? fallback);

  return (
    <MonoWide className={styles.workbench}>
      <div className={styles.tabs} role="tablist" aria-label={label}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={tab.id}
            type="button"
            role="tab"
            className={styles.tab}
            aria-selected={active === tab.id}
            aria-controls={`mono-panel-${tab.id}`}
            onClick={() => {
              setSelected({ hash, id: tab.id });
            }}
          >
            <span className={styles.tabTitle}>{tab.label}</span>
            <span className={styles.tabMeta}>{tab.meta}</span>
          </button>
        ))}
      </div>
      <div className={styles.body}>
        {tabs.map((tab) => (
          <div
            key={tab.id}
            id={`mono-panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={tab.id}
            hidden={active !== tab.id}
          >
            {tab.content}
          </div>
        ))}
      </div>
    </MonoWide>
  );
}

export type MonoSubOption<T extends string = string> = {
  id: T;
  label: string;
};

export type MonoSubBarProps<T extends string = string> = {
  label: string;
  options: ReadonlyArray<MonoSubOption<T>>;
  value: T;
  onChange: (value: T) => void;
  link?: { href: string; label: string };
};

/** Calm single-row borderless pill selector paired with an optional guide link. */
export function MonoSubBar<T extends string>({
  label,
  options,
  value,
  onChange,
  link,
}: MonoSubBarProps<T>) {
  return (
    <div className={styles.subBar}>
      <div className={styles.subPills} role="group" aria-label={label}>
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={styles.subPill}
            aria-pressed={option.id === value}
            onClick={() => {
              onChange(option.id);
            }}
          >
            {option.label}
          </button>
        ))}
      </div>
      {link !== undefined && (
        <a href={link.href} className={styles.subLink}>
          {link.label}
        </a>
      )}
    </div>
  );
}

export type MonoStagePairProps = {
  leftTitle: string;
  leftMeta: string;
  leftBody: ReactNode;
  rightTitle: string;
  rightMeta: string;
  rightBody: ReactNode;
  caption?: ReactNode;
  hidden?: boolean;
};

/** Uniform two-pane Input -> Output studio stage shared across workbench tabs. */
export function MonoStagePair({
  leftTitle,
  leftMeta,
  leftBody,
  rightTitle,
  rightMeta,
  rightBody,
  caption,
  hidden = false,
}: MonoStagePairProps) {
  return (
    <div className={styles.stageWrap} hidden={hidden}>
      <div className={styles.stage} aria-live="polite">
        <div className={styles.pane}>
          <div className={styles.paneHead}>
            <span>{leftTitle}</span>
            <span className={styles.paneMeta}>{leftMeta}</span>
          </div>
          <div className={styles.stageBody}>{leftBody}</div>
        </div>
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
        <div className={styles.pane}>
          <div className={styles.paneHead}>
            <span>{rightTitle}</span>
            <span className={styles.paneMeta}>{rightMeta}</span>
          </div>
          <div className={styles.stageBody}>{rightBody}</div>
        </div>
      </div>
      {caption !== undefined && <p className={styles.note}>{caption}</p>}
    </div>
  );
}
