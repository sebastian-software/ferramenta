import type { ReactNode } from "react";

import { MonoTable } from "./MonoReading.tsx";

type Score = { passed: number; total: number } | null;

export type MonoCoverageProps = {
  caption: ReactNode;
  columns: ReadonlyArray<{ key: string; label: string }>;
  rows: ReadonlyArray<{
    id: string;
    label: string;
    detail?: string;
    own?: boolean;
    scores: Readonly<Record<string, Score>>;
  }>;
  missing?: string;
};

/** The counts carry the result, including where a comparison has no measurement. */
function Result({ score, missing }: { score: Score | undefined; missing: string }) {
  if (score == null || score.total <= 0) return <small>{missing}</small>;
  return (
    <div className="mono-score">
      <span aria-hidden="true">
        <i style={{ width: `${(100 * score.passed) / score.total}%` }} />
      </span>
      <b>{`${score.passed} / ${score.total}`}</b>
    </div>
  );
}

export function MonoCoverage({
  caption,
  columns,
  rows,
  missing = "Not measured",
}: MonoCoverageProps) {
  return (
    <MonoTable caption={caption} className="mono-coverage">
      <thead>
        <tr>
          <th scope="col">Library</th>
          {columns.map((column) => (
            <th key={column.key} scope="col">
              {column.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id} data-own={row.own}>
            <th scope="row">
              {row.label}
              {row.detail !== undefined && <small>{row.detail}</small>}
            </th>
            {columns.map((column) => (
              <td key={column.key}>
                <Result score={row.scores[column.key]} missing={missing} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </MonoTable>
  );
}
