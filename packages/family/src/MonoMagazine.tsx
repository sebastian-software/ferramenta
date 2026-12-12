import { type ReactNode, useRef, useState } from "react";

import type { Identity } from "./identity.js";

import { displayName } from "./family.js";
import { MonoSegmented } from "./MonoChart.js";

export function MonoMagazine({ children }: { children: ReactNode }) {
  return <div className="mono-magazine">{children}</div>;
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
      <div className="mono-spread" aria-live="polite" aria-atomic="true">
        <div>
          {kicker != null && <div className="mono-folio">{kicker}</div>}
          <h1>{title}</h1>
          <div className="mono-subtitle">{subtitle}</div>
        </div>
        <div>
          {children}
          {actions != null && <div className="mono-actions">{actions}</div>}
        </div>
      </div>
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
        <div className="mono-spread">
          <h2>{title}</h2>
          <div>{lead}</div>
        </div>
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
  const [selected, setSelected] = useState<string>();
  const current = examples.find((example) => example.value === selected) ?? examples.at(0);
  if (current === undefined) return null;
  return (
    <div className="mono-examples">
      <MonoSegmented
        label={label}
        options={examples.map(({ label: caption, value }) => ({ label: caption, value }))}
        value={current.value}
        onChange={setSelected}
      />
      <div aria-live="polite" aria-atomic="true">
        {current.content}
      </div>
    </div>
  );
}
