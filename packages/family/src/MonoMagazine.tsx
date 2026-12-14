import { type ReactNode, useRef, useState } from "react";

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

export type MonoPhotoSource = { src: string; small: string };
export type MonoPhotographProps = {
  alt: string;
  placement?: "opening" | "side" | "wide";
} & MonoPhotoSource;

export function MonoPhotograph({ src, small, alt, placement = "wide" }: MonoPhotographProps) {
  const opening = placement === "opening";
  return (
    <img
      className="mono-photograph"
      data-placement={placement}
      src={src}
      srcSet={`${small} 960w, ${src} 2160w`}
      sizes={
        placement === "side"
          ? "(max-width: 760px) 90vw, min(48vw, 760px)"
          : "min(90vw, 60vw + 300px, 1400px, max(144px, min(78svh, 100svh - 112px)) * 16 / 9)"
      }
      width={2160}
      height={1215}
      alt={alt}
      loading={opening ? "eager" : "lazy"}
      fetchPriority={opening ? "high" : "auto"}
    />
  );
}

export type MonoMagazineHeroProps = {
  photo?: MonoPhotoSource;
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
  photo,
}: Pick<MonoMagazineHeroProps, "instrumentLabel" | "photo" | "product">) {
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
        data-product={product}
        type="button"
        aria-haspopup="dialog"
        aria-label={`Enlarge: ${instrumentLabel}`}
        onClick={() => dialogRef.current?.showModal()}
      >
        {photo ? <MonoPhotograph {...photo} alt={instrumentLabel} placement="opening" /> : art}
        <span aria-hidden="true">+</span>
      </button>
      <dialog aria-label={instrumentLabel} ref={dialogRef}>
        <form method="dialog">
          <button type="submit">Close ×</button>
        </form>
        <div role="region" aria-label="Enlarged instrument" tabIndex={0}>
          {photo ? (
            <img
              className="mono-photo-zoom"
              loading="lazy"
              src={photo.src}
              alt={instrumentLabel}
              width={2160}
              height={1215}
            />
          ) : (
            art
          )}
        </div>
      </dialog>
    </>
  );
}
export function MonoMagazineHero({
  product,
  instrumentLabel,
  photo,
  title,
  subtitle,
  children,
  actions,
  kicker,
  picker,
}: MonoMagazineHeroProps) {
  return (
    <div className="mono-edition">
      <Instrument photo={photo} product={product} instrumentLabel={instrumentLabel} />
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
  photo?: { alt: string; position: "left" | "right" } & MonoPhotoSource;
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
  photo,
  tone = "paper",
  children,
}: MonoChapterProps) {
  return (
    <section className="mono-chapter" id={id} data-tone={tone}>
      <div className="mono-edition">
        <div className="mono-folio">{label}</div>
        {photo ? (
          <div className="mono-photo-intro" data-position={photo.position}>
            <div>
              <h2>{title}</h2>
              {lead}
            </div>
            <MonoPhotograph src={photo.src} small={photo.small} alt={photo.alt} placement="side" />
          </div>
        ) : (
          <MonoSpread>
            <h2>{title}</h2>
            <div>{lead}</div>
          </MonoSpread>
        )}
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

type ImageSide = { src: string; label: string };
export type MonoImageCompareProps = {
  alt: string;
  left: ImageSide;
  right: ImageSide;
  width: number;
  height: number;
};

/** Compare registered images with the same dimensions, including by keyboard. */
export function MonoImageCompare({ alt, left, right, width, height }: MonoImageCompareProps) {
  const [split, setSplit] = useState(50);
  return (
    <figure className="mono-image-compare">
      <div>
        <img src={right.src} alt={alt} loading="lazy" width={width} height={height} />
        <img
          src={left.src}
          alt=""
          loading="lazy"
          width={width}
          height={height}
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        />
        <span aria-hidden="true" style={{ left: `${split}%` }} />
        <input
          type="range"
          min="0"
          max="100"
          value={split}
          aria-label={`Compare ${left.label} with ${right.label}`}
          aria-valuetext={`${split}% ${left.label}, ${100 - split}% ${right.label}`}
          onChange={(event) => {
            setSplit(event.currentTarget.valueAsNumber);
          }}
        />
      </div>
      <figcaption>
        <a href={left.src}>{left.label}</a>
        <a href={right.src}>{right.label}</a>
      </figcaption>
    </figure>
  );
}
