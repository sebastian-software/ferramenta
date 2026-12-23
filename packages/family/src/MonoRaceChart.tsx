import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";

import * as styles from "./MonoRaceChart.css.ts";

export type MonoRaceRow = {
  id: string;
  label: string;
  sub: string;
  value: number;
  own?: boolean;
};

export type MonoRaceChartProps = {
  title: string;
  description: ReactNode;
  ariaLabel: string;
  rows: readonly MonoRaceRow[];
  controls?: ReactNode;
  actions?: ReactNode;
  reportLink?: ReactNode;
};

const reducedMotion = () =>
  typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

const afterTwoFrames = (callback: () => void) => {
  requestAnimationFrame(() => {
    requestAnimationFrame(callback);
  });
};

function niceScale(maxValue: number): { max: number; ticks: number[] } {
  const step = maxValue <= 12 ? 2 : maxValue <= 30 ? 5 : maxValue <= 150 ? 30 : 40;
  const max = Math.max(step, Math.ceil(maxValue / step) * step);
  const ticks: number[] = [];
  for (let tick = 0; tick <= max; tick += step) ticks.push(tick === 0 ? 1 : tick);
  return { max, ticks };
}

function useRaceReveal() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  const trigger = () => {
    setActive(false);
    afterTwoFrames(() => {
      setActive(true);
    });
  };

  useEffect(() => {
    const element = rootRef.current;
    if (element === null || typeof IntersectionObserver !== "function" || reducedMotion()) return;
    let revealed = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!revealed && entries.some((entry) => entry.isIntersecting)) {
          revealed = true;
          trigger();
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, []);

  const replay = () => {
    if (!reducedMotion()) trigger();
  };

  return { rootRef, active, replay };
}

function RaceBar({
  row,
  scaleMax,
  active,
}: {
  row: MonoRaceRow;
  scaleMax: number;
  active: boolean;
}) {
  const widthPct = Math.min(100, (row.value / scaleMax) * 100);
  const durationMs =
    row.own === true ? 260 : Math.min(1100, Math.round(320 + (row.value / scaleMax) * 760));
  const barStyle: CSSProperties = {
    width: active ? `${widthPct.toFixed(2)}%` : "0%",
    transitionDuration: `${durationMs}ms`,
  };
  return (
    <li className={styles.row}>
      <div className={styles.meta}>
        <span className={row.own === true ? styles.nameOwn : styles.name}>{row.label}</span>
        <span className={styles.sub}>{row.sub}</span>
      </div>
      <div className={styles.track} aria-hidden="true">
        <div className={row.own === true ? styles.fillOwn : styles.fill} style={barStyle} />
      </div>
      <span className={row.own === true ? styles.valOwn : styles.val}>
        {row.own === true ? "1.00×" : `${row.value.toFixed(2)}×`}
      </span>
    </li>
  );
}

function RaceScale({ ticks }: { ticks: readonly number[] }) {
  return (
    <div className={styles.scale} aria-hidden="true">
      <span className={styles.scaleSpacer} />
      <div className={styles.ticks}>
        {ticks.map((tick) => (
          <span key={tick}>{tick}×</span>
        ))}
      </div>
      <span className={styles.scaleSpacer} />
    </div>
  );
}

/** Scroll-triggered animated benchmark race with dynamic un-capped scale. */
export function MonoRaceChart({
  title,
  description,
  ariaLabel,
  rows,
  controls,
  actions,
  reportLink,
}: MonoRaceChartProps) {
  const { rootRef, active, replay } = useRaceReveal();
  const scale = niceScale(Math.max(1, ...rows.map((row) => row.value)));

  return (
    <div className={`mono-wide ${styles.deck}`} ref={rootRef}>
      <div className={styles.head}>
        <div>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.desc}>{description}</p>
        </div>
        <button type="button" className={styles.replay} onClick={replay}>
          Replay race
        </button>
      </div>
      {controls !== undefined && <div className={styles.controls}>{controls}</div>}
      <ol className={styles.list} aria-label={ariaLabel}>
        {rows.map((row) => (
          <RaceBar key={row.id} row={row} scaleMax={scale.max} active={active} />
        ))}
      </ol>
      <RaceScale ticks={scale.ticks} />
      {(actions !== undefined || reportLink !== undefined) && (
        <div className={styles.actions}>
          {actions !== undefined && <div className={styles.modalBtns}>{actions}</div>}
          {reportLink}
        </div>
      )}
    </div>
  );
}
