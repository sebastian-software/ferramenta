import { useRef, useState } from "react";

import * as styles from "./MonoHeroInstall.css.ts";
import { useHorizontalOverflow } from "./ReadingSupport.tsx";

export type MonoHeroCommand = {
  id: string;
  label: string;
  command: string;
};

export type MonoHeroInstallProps = {
  commands: readonly MonoHeroCommand[];
  label?: string;
};

function CommandBar({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);
  const codeRef = useRef<HTMLElement>(null);
  // A command wider than the bar scrolls, so the keyboard has to reach it.
  const overflows = useHorizontalOverflow(codeRef);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      globalThis.setTimeout(() => {
        setCopied(false);
      }, 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={styles.bar}>
      <span className={styles.prompt} aria-hidden="true">
        $
      </span>
      <code ref={codeRef} className={styles.code} tabIndex={overflows ? 0 : undefined}>
        {command}
      </code>
      <button
        type="button"
        className={styles.copy}
        onClick={() => {
          void handleCopy();
        }}
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

/** Compact runtime switcher and copyable install command embedded inside a Foundry hero. */
export function MonoHeroInstall({ commands, label = "Quick install" }: MonoHeroInstallProps) {
  const first = commands.at(0);
  const [selected, setSelected] = useState(first?.id ?? "");
  if (first === undefined) return null;
  const current = commands.find((item) => item.id === selected) ?? first;

  return (
    <div className={styles.root} aria-label={label}>
      {commands.length > 1 && (
        <div className={styles.tabs} role="group" aria-label="Runtime">
          {commands.map((item) => (
            <button
              key={item.id}
              type="button"
              className={styles.tab}
              aria-pressed={item.id === current.id}
              onClick={() => {
                setSelected(item.id);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
      <CommandBar key={current.id} command={current.command} />
    </div>
  );
}
