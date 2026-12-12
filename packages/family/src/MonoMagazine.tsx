import { type ReactNode, useRef } from "react";

import type { Identity } from "./identity.js";

import { displayName } from "./family.js";
import { useChoice } from "./MonoChart.js";

export function MonoMagazine({ children }: { children: ReactNode }) {
  return <div className="mono-magazine">{children}</div>;
}

export type MonoSpreadProps = {
  children: ReactNode;
  layout?: "balanced" | "leading" | "trailing";
  announce?: boolean;
};

export function MonoSpread({ children, layout = "leading", announce = false }: MonoSpreadProps) {
  return (
    <div
      className="mono-spread"
      data-layout={layout}
      aria-live={announce ? "polite" : undefined}
      aria-atomic={announce || undefined}
    >
      {children}
    </div>
  );
}

export function MonoActions({ children }: { children: ReactNode }) {
  return <div className="mono-actions">{children}</div>;
}

export function MonoDisclosure({ summary, children }: { summary: ReactNode; children: ReactNode }) {
  return (
    <details>
      <summary>{summary}</summary>
      {children}
    </details>
  );
}

export type MonoMagazineHeroProps = {
  product: Identity;
  instrumentLabel: string;
  title: string;
  subtitle: ReactNode;
  children: ReactNode;
  kicker?: ReactNode;
  picker?: ReactNode;
  actions?: ReactNode;
};

function Instrument({
  product,
  instrumentLabel,
}: Pick<MonoMagazineHeroProps, "instrumentLabel" | "product">) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const art = (
    <span
      className="ferra-instrument"
      data-product={product}
      role="img"
      aria-label={instrumentLabel}
    />
  );
  return (
    <>
      <button
        className="mono-enlarge"
        type="button"
        aria-haspopup="dialog"
        aria-label={`Enlarge: ${instrumentLabel}`}
        onClick={() => dialogRef.current?.showModal()}
      >
        {art}
        <span aria-hidden="true">+</span>
      </button>
      <dialog aria-label={instrumentLabel} ref={dialogRef}>
        <form method="dialog">
          <button type="submit">Close ×</button>
        </form>
        <div role="region" aria-label="Enlarged instrument" tabIndex={0}>
          {art}
        </div>
      </dialog>
    </>
  );
}
export function MonoMagazineHero({
  product,
  instrumentLabel,
  title,
  subtitle,
  children,
  actions,
  kicker,
  picker,
}: MonoMagazineHeroProps) {
  return (
    <div className="mono-edition">
      <Instrument product={product} instrumentLabel={instrumentLabel} />
      <MonoSpread announce>
        <div>
          {kicker != null && <div className="mono-folio">{kicker}</div>}
          <h1>{title}</h1>
          <div className="mono-subtitle">{subtitle}</div>
        </div>
        <div>
          {children}
          {actions != null && <MonoActions>{actions}</MonoActions>}
        </div>
      </MonoSpread>
      {picker}
    </div>
  );
}

export type MonoChapterProps = {
  id: string;
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "graphite" | "paper" | "sheet";
  children: ReactNode;
};

export function MonoChapter({
  id,
  label,
  title,
  lead,
  tone = "paper",
  children,
}: MonoChapterProps) {
  return (
    <section className="mono-chapter" id={id} data-tone={tone}>
      <div className="mono-edition">
        <div className="mono-folio">{label}</div>
        <MonoSpread>
          <h2>{title}</h2>
          <div>{lead}</div>
        </MonoSpread>
        {children}
      </div>
    </section>
  );
}

export type MonoProductIconProps = { product: Identity; size?: number };

export function MonoProductIcon({ product, size = 72 }: MonoProductIconProps) {
  return (
    <span
      aria-hidden="true"
      className="mono-product-icon"
      data-product={product === "ferrixel" ? "ferrisma" : product}
      data-art={size < 48 ? 32 : 128}
      style={{ width: size, height: size }}
    />
  );
}

export type MonoToolPickerProps = {
  label: string;
  products: readonly Identity[];
  value: Identity;
  onChange: (product: Identity, pointer: boolean) => void;
};

export function MonoToolPicker({ label, products, value, onChange }: MonoToolPickerProps) {
  return (
    <div role="group" aria-label={label} className="mono-tool-picker">
      {products.map((product) => (
        <button
          key={product}
          type="button"
          aria-pressed={value === product}
          onClick={(event) => {
            onChange(product, event.detail > 0);
          }}
        >
          <MonoProductIcon product={product} />
          {displayName(product)}
        </button>
      ))}
    </div>
  );
}

export type MonoExampleSwitchProps = {
  label: string;
  examples: ReadonlyArray<{ label: string; value: string; content: ReactNode }>;
};

export function MonoExampleSwitch({ label, examples }: MonoExampleSwitchProps) {
  const { current, controls } = useChoice(label, examples, true);
  if (current === undefined) return null;
  return (
    <div className="mono-examples">
      {controls}
      <div aria-live="polite" aria-atomic="true">
        {current.content}
      </div>
    </div>
  );
}
