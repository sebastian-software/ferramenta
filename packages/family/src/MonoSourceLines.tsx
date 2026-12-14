export type MonoSourceLine = {
  tokens: ReadonlyArray<{ text: string; color?: string }>;
};

export type MonoSourceLinesProps = {
  lines: readonly MonoSourceLine[];
  /** One-based line numbers from a diagnostic report. */
  marked?: readonly number[];
};

/** Render tokens as text, including when a sample itself contains HTML. */
export function MonoSourceLines({ lines, marked = [] }: MonoSourceLinesProps) {
  return (
    <ol className="mono-source-lines">
      {lines.map(({ tokens }, index) => (
        <li key={String(index + 1)} data-marked={marked.includes(index + 1) ? true : undefined}>
          <code>
            {tokens.map(({ text, color }, column) => (
              <span key={String(column)} style={{ color }}>
                {text}
              </span>
            ))}
          </code>
        </li>
      ))}
    </ol>
  );
}
