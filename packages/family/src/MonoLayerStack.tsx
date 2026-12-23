import type { ReactNode } from "react";

import * as styles from "./MonoLayerStack.css.ts";
import { MonoWide } from "./MonoSpecimens.tsx";

export type MonoLayerTone = "core" | "ecosystem" | "optional" | "standard";

export type MonoLayerItem = {
  code: string;
  role: string;
  title: string;
  metric: string;
  status: string;
  chips: readonly string[];
  tone: MonoLayerTone;
};

export type MonoLayerStackProps = {
  label?: string;
  layers: readonly MonoLayerItem[];
  footerText?: ReactNode;
  footerActions?: ReactNode;
};

/** Vertical architectural stack showing how opt-in layers build on core standards. */
export function MonoLayerStack({
  label = "Layered architecture",
  layers,
  footerText,
  footerActions,
}: MonoLayerStackProps) {
  return (
    <MonoWide className={styles.wrap}>
      <ol className={styles.stack} aria-label={label}>
        {layers.map((layer) => (
          <li key={layer.code} className={styles.tier}>
            <div className={styles.rail} aria-hidden="true">
              <span className={styles.codeTone[layer.tone]}>{layer.code}</span>
            </div>
            <div className={styles.bodyTone[layer.tone]}>
              <div className={styles.main}>
                <span className={styles.role}>{layer.role}</span>
                <h3 className={styles.title}>{layer.title}</h3>
                <ul className={styles.chips}>
                  {layer.chips.map((chip) => (
                    <li key={chip} className={styles.chip}>
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.score}>
                <strong className={styles.metricTone[layer.tone]}>{layer.metric}</strong>
                <span className={styles.pillTone[layer.tone]}>{layer.status}</span>
              </div>
            </div>
          </li>
        ))}
      </ol>
      {(footerText !== undefined || footerActions !== undefined) && (
        <div className={styles.footer}>
          {footerText !== undefined && <p className={styles.footerText}>{footerText}</p>}
          {footerActions !== undefined && <div className={styles.footerBtns}>{footerActions}</div>}
        </div>
      )}
    </MonoWide>
  );
}
