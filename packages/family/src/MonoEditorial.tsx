import type { ReactNode } from "react";

import { MonoPhotograph, type MonoPhotoSource } from "./MonoMagazine.js";
import { MonoSheet } from "./MonoSpecimens.js";

/* The magazine's small editorial parts: notes, figures, questions and photographs
   that sit between or across chapters (ADR-0013, amendment of 2026-12-17). */

export type MonoInterludeProps = { alt: string } & MonoPhotoSource;

/** A photograph across the whole window between two chapters. */
export function MonoInterlude({ src, small, alt }: MonoInterludeProps) {
  return (
    <figure className="mono-interlude">
      <img
        src={src}
        srcSet={`${small} 960w, ${src} 2160w`}
        sizes="100vw"
        width={2160}
        height={1215}
        alt={alt}
        loading="lazy"
      />
    </figure>
  );
}

export type MonoPhotoSheetProps = {
  photo: { alt: string } & MonoPhotoSource;
  /** The side of the photograph the sheet is laid on. */
  side?: "left" | "right";
  label: ReactNode;
  meta?: ReactNode;
  children: ReactNode;
};

/** A specimen laid over the lower edge of a photograph, like a proof on the press bed. */
export function MonoPhotoSheet({
  photo,
  side = "right",
  label,
  meta,
  children,
}: MonoPhotoSheetProps) {
  return (
    <figure className="mono-photo-sheet" data-side={side}>
      <MonoPhotograph src={photo.src} small={photo.small} alt={photo.alt} placement="side" />
      <MonoSheet label={label} meta={meta}>
        {children}
      </MonoSheet>
    </figure>
  );
}

export type MonoBesideProps = {
  /** The illustration, such as an image, an SVG or a `MonoSheet` with one; at most 240px high. */
  figure: ReactNode;
  children: ReactNode;
};

/** Text on the left with a small illustration on the right; it follows the text on phones. */
export function MonoBeside({ figure, children }: MonoBesideProps) {
  return (
    <div className="mono-beside">
      <div>{children}</div>
      <div className="mono-beside-figure">{figure}</div>
    </div>
  );
}

export type MonoAsideProps = { label: ReactNode; children: ReactNode; links?: ReactNode };

/** A short note beside the main thread: a label, two or three sentences and a way on. */
export function MonoAside({ label, children, links }: MonoAsideProps) {
  return (
    <div className="mono-aside">
      <h3>{label}</h3>
      {children}
      {links != null && <div className="mono-aside-links">{links}</div>}
    </div>
  );
}

/** Two to four `MonoAside` notes in a row; they stack on phones. */
export function MonoAsides({ children }: { children: ReactNode }) {
  return <div className="mono-asides">{children}</div>;
}

export type MonoFiguresProps = {
  label: string;
  items: ReadonlyArray<{ value: ReactNode; label: string; description?: ReactNode }>;
};

/** A row of facts set in large figures. Product sites only: the family page names no figures. */
export function MonoFigures({ label, items }: MonoFiguresProps) {
  return (
    <dl className="mono-figures" aria-label={label}>
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd className="mono-figure">{item.value}</dd>
          {item.description != null && <dd>{item.description}</dd>}
        </div>
      ))}
    </dl>
  );
}

export type MonoQuestionsProps = {
  items: ReadonlyArray<{ question: string; answer: ReactNode }>;
};

/** Background questions, gathered in one list instead of spread over the chapters. */
export function MonoQuestions({ items }: MonoQuestionsProps) {
  return (
    <div className="mono-questions">
      {items.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <div>{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
