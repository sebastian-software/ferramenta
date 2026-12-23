import {
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import type { Identity } from "./identity.ts";

import { displayName, WORKSHOP } from "./family.js";
import { MonoProductIcon } from "./MonoMagazine.tsx";

const classes = (base: string, extra?: string) =>
  extra === undefined || extra.length === 0 ? base : `${base} ${extra}`;

/** The page ground: one authored light scheme, scoped to its wrapper. */
export function MonoPage({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div {...props} className={classes("mono", className)} />;
}

export type MonoHeaderProps = {
  product: Identity;
  /** Where the product name leads, usually the homepage. */
  home: string;
  /** The page's main links, each a keyed element; they fold into a menu on narrow screens. */
  links: ReactElement[];
  navLabel?: string;
  /** The current release, shown as a quiet version number. */
  release?: string;
  /** Controls that stay visible at every width, such as search. */
  actions?: ReactNode;
  /** The source repository, shown as GitHub's mark at the end of the row at every width. */
  repository?: string;
  /** Where the family link leads; ferramenta.dev by default, `null` on the family site itself. */
  familyHref?: null | string;
  /** The page's first step, set as a small enamel button at the end of the row. */
  start?: { href: string; label?: string };
};

/** Menu state that closes on Escape, on a click outside or on a link, and when the screen widens. */
function useMenu() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const close = () => {
      setOpen(false);
    };
    if (!open) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      buttonRef.current?.focus();
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (headerRef.current?.contains(target) !== true || target.closest(".mono-menu a")) close();
    };
    const wide = matchMedia("(min-width: 961px)");
    const onWide = () => {
      if (wide.matches) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);
  return { open, setOpen, headerRef, buttonRef };
}

type MenuProps = {
  id: string;
  familyHref: null | string;
  navLabel: string;
  release: string | undefined;
} & Pick<MonoHeaderProps, "links">;

function MonoMenu({ id, links, navLabel, release, familyHref }: MenuProps) {
  return (
    <div className="mono-menu" id={id}>
      <nav aria-label={navLabel}>
        <ul>
          {links.map((link) => (
            <li key={link.key}>{link}</li>
          ))}
        </ul>
      </nav>
      <div className="mono-header-end">
        {release !== undefined && (
          <span className="mono-release" title="Current release">
            v{release}
          </span>
        )}
        {familyHref !== null && (
          <a className="mono-family" href={familyHref}>
            <MonoProductIcon product="ferramenta" size={24} />
            Ferramenta
          </a>
        )}
      </div>
    </div>
  );
}

/** Controls at the end of the row: search, a menu, GitHub's mark and the first step. */
function HeaderActions({
  actions,
  repository,
  start,
}: {
  actions: ReactNode;
  repository: string | undefined;
  start: MonoHeaderProps["start"] | undefined;
}) {
  if ((actions === undefined || actions === null) && repository === undefined && !start) {
    return null;
  }
  return (
    <div className="mono-header-actions">
      {actions}
      {repository !== undefined && (
        <a className="mono-repository" href={repository} aria-label="Source code on GitHub">
          <svg className="icon" width="20" height="20" aria-hidden="true">
            <use href="#i-github" />
          </svg>
        </a>
      )}
      {start && (
        <a className="mono-header-start" href={start.href}>
          {start.label ?? "Get started"}
        </a>
      )}
    </div>
  );
}

/** The navigation bar: paper with a brushed steel edge. Its links fold into a menu below 961px. */
export function MonoHeader({
  product,
  home,
  links,
  navLabel = "Main",
  release,
  actions,
  repository,
  familyHref = "https://ferramenta.dev",
  start,
}: MonoHeaderProps) {
  const { open, setOpen, headerRef, buttonRef } = useMenu();
  const menuId = useId();
  return (
    <header className="mono-header" ref={headerRef} data-open={open}>
      <div className="mono-header-in">
        <a className="mono-brand" href={home}>
          <MonoProductIcon product={product} size={32} />
          {displayName(product)}
        </a>
        <button
          ref={buttonRef}
          className="mono-menu-button"
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => {
            setOpen(!open);
          }}
        >
          <i aria-hidden="true" />
          <span className="mono-menu-label">Menu</span>
        </button>
        <MonoMenu
          id={menuId}
          links={links}
          navLabel={navLabel}
          release={release}
          familyHref={familyHref}
        />
        <HeaderActions actions={actions} repository={repository} start={start} />
      </div>
    </header>
  );
}

export type MonoFooterProps = {
  product: Identity;
  home: string;
  /** Further links after GitHub, such as crates.io or npm. */
  children?: ReactNode;
};

export function MonoFooter({ product, home, children }: MonoFooterProps) {
  return (
    <footer className="mono-footer">
      <div className="mono-footer-in">
        <MonoProductIcon product={product} size={24} />
        {product === "ferramenta" ? (
          <p>
            <a href={home}>Ferramenta</a>, Rust engines from one workshop
          </p>
        ) : (
          <p>
            <a href={home}>{displayName(product)}</a>, part of{" "}
            <a href="https://ferramenta.dev">Ferramenta</a>
          </p>
        )}
        {children}
        <a href={WORKSHOP.imprint}>Imprint</a>
        <a href={WORKSHOP.privacy}>Privacy</a>
        <p className="mono-footer-copy">
          © {new Date().getFullYear()} {WORKSHOP.company}
        </p>
      </div>
    </footer>
  );
}
