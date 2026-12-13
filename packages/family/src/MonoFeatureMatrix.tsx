import type { ReactNode } from "react";

export type MonoFeatureMatrixProps = {
  caption: string;
  exampleLabel: string;
  columns: ReadonlyArray<{ key: string; label: string; detail?: string; own?: boolean }>;
  rows: ReadonlyArray<{
    id: string;
    label: string;
    example: ReactNode;
    support: Readonly<Partial<Record<string, boolean>>>;
  }>;
};

/** Keep each example beside the results, even on a narrow screen. */
export function MonoFeatureMatrix({
  caption,
  exampleLabel,
  columns,
  rows,
}: MonoFeatureMatrixProps) {
  return (
    <table className="mono-matrix">
      <caption className="mono-visually-hidden">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Feature</th>
          <th scope="col">{exampleLabel}</th>
          {columns.map((column) => (
            <th key={column.key} scope="col" data-own={column.own}>
              {column.label}
              {column.detail !== undefined && <small>{column.detail}</small>}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <th scope="row">{row.label}</th>
            <td>{row.example}</td>
            {columns.map((column) => {
              const result = row.support[column.key];
              return (
                <td
                  key={column.key}
                  className="mono-support"
                  data-own={column.own}
                  data-yes={result}
                >
                  <span aria-hidden="true">{column.label} </span>
                  {result === undefined ? "Untested" : result ? "Yes" : "No"}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
