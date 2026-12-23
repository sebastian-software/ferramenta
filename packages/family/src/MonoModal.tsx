import { type ReactNode, useEffect, useId, useRef } from "react";

import * as styles from "./MonoModal.css.ts";

export type MonoModalProps = {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
};

function useEscapeScrollLock(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    globalThis.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      globalThis.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);
}

/** Moves focus to the close button while open, then back to what had it before. */
function useDialogFocus(open: boolean) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement;
    closeRef.current?.focus();
    return () => {
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, [open]);
  return closeRef;
}

/**
 * Accessible SSR-friendly modal dialog. Keeps children mounted inside a hidden
 * container while closed so static prerendering and build checks can inspect
 * benchmark tables and conformance matrices without cluttering the page flow.
 */
export function MonoModal({ open, title, subtitle, onClose, children }: MonoModalProps) {
  const titleId = useId();
  const closeRef = useDialogFocus(open);
  useEscapeScrollLock(open, onClose);

  return (
    <div
      className={styles.backdrop}
      hidden={!open}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
    >
      <div className={styles.panel}>
        <div className={styles.head}>
          <div className={styles.heading}>
            <h3 id={titleId} className={styles.title}>
              {title}
            </h3>
            {subtitle !== undefined && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
          <button
            ref={closeRef}
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label={`Close ${title}`}
          >
            Close
          </button>
        </div>
        {/* A short screen scrolls the body, so the keyboard has to reach it. */}
        <div className={styles.body} role="region" aria-labelledby={titleId} tabIndex={0}>
          {children}
        </div>
      </div>
    </div>
  );
}
