import {
  type ReactNode,
  type RefObject,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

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

/**
 * True for a plain click on a link to the address already shown. The browser
 * fires no `hashchange` for it, so the workbench has to notice the click.
 */
function repeatsLocation(event: MouseEvent) {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return false;
  }
  const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
  return link instanceof HTMLAnchorElement && link.href === globalThis.location.href;
}

/**
 * The tab picked by hand, until the page is sent to one of these tabs again:
 * by a new hash, or by a link that repeats the current one.
 */
function useManualTab(tabListRef: RefObject<HTMLElement | null>) {
  const [manual, setManual] = useState<null | string>(null);
  useEffect(() => {
    const followHash = () => {
      const target = document.getElementById(getHashSnapshot());
      if (target !== null && tabListRef.current?.contains(target) === true) setManual(null);
    };
    const onClick = (event: MouseEvent) => {
      if (repeatsLocation(event)) followHash();
    };
    globalThis.addEventListener("hashchange", followHash);
    document.addEventListener("click", onClick);
    return () => {
      globalThis.removeEventListener("hashchange", followHash);
      document.removeEventListener("click", onClick);
    };
  }, [tabListRef]);
  return [manual, setManual] as const;
}

/** Tabbed Foundry workbench with URL hash synchronization (#tab-id). */
export function MonoWorkbench({ label = "Capabilities", tabs, defaultTab }: MonoWorkbenchProps) {
  const hash = useSyncExternalStore(subscribeHash, getHashSnapshot, getServerHashSnapshot);
  const tabListRef = useRef<HTMLDivElement>(null);
  const [manual, setManual] = useManualTab(tabListRef);
  const hashTab = tabs.find((tab) => tab.id === hash)?.id;
  const fallback = defaultTab ?? tabs.at(0)?.id ?? "";
  const active = manual ?? hashTab ?? fallback;

  return (
    <MonoWide className={styles.workbench}>
      <div ref={tabListRef} className={styles.tabs} role="tablist" aria-label={label}>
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
              setManual(tab.id);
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
