import { type ReactNode, useState } from "react";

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
  const wide = "min(90vw, 60vw + 300px, 1400px, max(144px, min(78svh, 100svh - 112px)) * 16 / 9)";
  const sizes = {
    side: "(max-width: 760px) 90vw, min(48vw, 760px)",
    wide,
    opening: `(min-width: 961px) calc(min(90vw, 60vw + 300px, 1400px, max(1000px, 150svh)) * 0.4775), ${wide}`,
  };
  return (
    <img
      className="mono-photograph"
      data-placement={placement}
      src={src}
      srcSet={`${small} 960w, ${src} 2160w`}
      sizes={sizes[placement]}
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
      <div className="mono-hero-art" data-product={product}>
        {photo ? (
          <MonoPhotograph {...photo} alt={instrumentLabel} placement="opening" />
        ) : (
          <span
            className="ferra-instrument"
            data-product={product}
            role="img"
            aria-label={instrumentLabel}
          />
        )}
      </div>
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
  /** The chapter's photograph beside its heading; it runs to the window edge on its side. */
  photo?: { alt: string; position: "left" | "right" } & MonoPhotoSource;
  id: string;
  /** A short name for the chapter, without a number. */
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  /** One sentence in italics that carries the reader over from the previous chapter. */
  bridge?: ReactNode;
  /** Which side of the spread the heading takes when there is no photograph. */
  align?: "end" | "start";
  /** `sheet` is kept for existing pages and renders on paper: sheets lift specimens, not chapters. */
  tone?: "graphite" | "paper" | "sheet";
  children: ReactNode;
};

function ChapterHead({
  bridge,
  label,
  title,
  lead,
}: Pick<MonoChapterProps, "bridge" | "label" | "lead" | "title">) {
  return (
    <div className="mono-chapter-head">
      {bridge != null && <p className="mono-bridge">{bridge}</p>}
      <div className="mono-folio">{label}</div>
      <h2>{title}</h2>
      {lead != null && <div className="mono-lead">{lead}</div>}
    </div>
  );
}

export function MonoChapter({
  id,
  label,
  title,
  lead,
  bridge,
  photo,
  align = "start",
  tone = "paper",
  children,
}: MonoChapterProps) {
  const head = <ChapterHead bridge={bridge} label={label} title={title} lead={lead} />;
  return (
    <section
      className="mono-chapter"
      id={id}
      data-tone={tone === "sheet" ? "paper" : tone}
      data-align={photo ? undefined : align}
    >
      <div className="mono-edition">
        {photo ? (
          <div className="mono-photo-intro" data-position={photo.position}>
            {head}
            <MonoPhotograph src={photo.src} small={photo.small} alt={photo.alt} placement="side" />
          </div>
        ) : (
          head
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
