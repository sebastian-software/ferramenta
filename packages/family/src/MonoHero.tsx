import type { ReactNode } from "react";

import type { Identity } from "./identity.js";

import { MonoActions, type MonoPhotoSource, MonoSpread } from "./MonoMagazine.js";

/**
 * The opening photograph recomposed as a 21:9 banner: the instrument in the
 * right half, a calm washed-out left side that carries the headline. Encoded
 * at 2880 and 1280 pixels wide.
 */
export type MonoBannerSource = MonoPhotoSource;

export type MonoHeroFigure = {
  value: ReactNode;
  label: string;
  /** The chapter that proves the figure. */
  href: string;
};

export type MonoMagazineHeroProps = {
  photo?: MonoPhotoSource;
  /** The banner version of the photograph. Without it the photograph fades in from the right. */
  banner?: MonoBannerSource;
  product: Identity;
  instrumentLabel: string;
  title: string;
  subtitle: ReactNode;
  children: ReactNode;
  kicker?: ReactNode;
  picker?: ReactNode;
  actions?: ReactNode;
  /** Up to four proven figures in a row below the banner, each leading to its chapter. */
  figures?: readonly MonoHeroFigure[];
};

function HeroFigures({ figures }: { figures: readonly MonoHeroFigure[] }) {
  return (
    <ul className="mono-hero-figures">
      {figures.map((figure) => (
        <li key={figure.href}>
          <a href={figure.href}>
            <b>{figure.value}</b>
            <span>{figure.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** The banner master when there is one; otherwise the opening photograph, faded in from the right. */
function BannerPhoto({
  photo,
  banner,
  alt,
}: {
  photo: MonoPhotoSource;
  banner: MonoBannerSource | undefined;
  alt: string;
}) {
  const source = banner
    ? { ...banner, set: `${banner.small} 1280w, ${banner.src} 2880w`, width: 2880, height: 1234 }
    : { ...photo, set: `${photo.small} 960w, ${photo.src} 2160w`, width: 2160, height: 1215 };
  return (
    <img
      className="mono-banner-photo"
      src={source.src}
      srcSet={source.set}
      sizes={banner ? "100vw" : "(min-width: 761px) 66vw, 100vw"}
      width={source.width}
      height={source.height}
      alt={alt}
      fetchPriority="high"
    />
  );
}

type BannerHeroProps = { photo: MonoPhotoSource } & Omit<
  MonoMagazineHeroProps,
  "photo" | "product"
>;

/**
 * A photograph opens as a banner across the window: the promise is the page's
 * heading, set in ink on the photograph's light left side, and the product's
 * name leads the line above it.
 */
function BannerHero({
  photo,
  banner,
  instrumentLabel,
  title,
  subtitle,
  children,
  actions,
  kicker,
  picker,
  figures,
}: BannerHeroProps) {
  const hasFigures = figures !== undefined && figures.length > 0;
  return (
    <>
      <div className="mono-banner" data-source={banner ? "banner" : "photo"}>
        <BannerPhoto photo={photo} banner={banner} alt={instrumentLabel} />
        <div className="mono-banner-in">
          <div className="mono-banner-copy" aria-live="polite" aria-atomic>
            <p className="mono-folio">
              <strong>{title}</strong>
              {kicker != null && <span aria-hidden="true"> · </span>}
              {kicker}
            </p>
            <h1>{subtitle}</h1>
            <div className="mono-banner-pitch">{children}</div>
            {actions != null && <MonoActions>{actions}</MonoActions>}
          </div>
        </div>
      </div>
      {(hasFigures || picker != null) && (
        <div className="mono-edition mono-hero-after">
          {hasFigures && <HeroFigures figures={figures} />}
          {picker}
        </div>
      )}
    </>
  );
}

/** The opening: a photograph as a banner, or the member's instrument as a plate above the title. */
export function MonoMagazineHero({ product, photo, ...props }: MonoMagazineHeroProps) {
  if (photo) return <BannerHero photo={photo} {...props} />;
  const { instrumentLabel, title, subtitle, children, actions, kicker, picker } = props;
  return (
    <div className="mono-edition">
      <div className="mono-hero-art" data-product={product}>
        <span
          className="ferra-instrument"
          data-product={product}
          role="img"
          aria-label={instrumentLabel}
        />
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
