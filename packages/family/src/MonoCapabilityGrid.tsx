import * as styles from "./MonoCapabilityGrid.css.ts";
import { MonoWide } from "./MonoSpecimens.tsx";

export type MonoCapabilityItem = {
  tag: string;
  title: string;
  summary: string;
  meta: string;
  href: string;
};

export type MonoCapabilityGridProps = {
  items: readonly MonoCapabilityItem[];
  label?: string;
};

/** Three-column overview grid linking directly to the homepage's deep-dive chapters. */
export function MonoCapabilityGrid({ items, label = "Capabilities" }: MonoCapabilityGridProps) {
  return (
    <MonoWide className={styles.wrap}>
      <div className={styles.grid} role="navigation" aria-label={label}>
        {items.map((item) => (
          <a key={item.tag} href={item.href} className={styles.card}>
            <span className={styles.tag}>{item.tag}</span>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.summary}>{item.summary}</p>
            <span className={styles.meta}>
              <span>{item.meta}</span>
              <span aria-hidden="true">→</span>
            </span>
          </a>
        ))}
      </div>
    </MonoWide>
  );
}
