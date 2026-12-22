/** The kit's small illustration: one amount on a scale that reads whole grams. */
export function RoundingSketch() {
  return (
    <svg viewBox="0 0 360 150" role="img" aria-label="453.6 on a scale, between 453 and 454 grams">
      <g fill="none" stroke="var(--mono-steel-3)" strokeWidth="1.5">
        <path d="M30 96h300" />
        <path d="M60 80v32M300 80v32" stroke="var(--mono-ink)" />
        <path d="M84 88v16M108 88v16M132 88v16M156 88v16M180 84v24M204 88v16M228 88v16M252 88v16M276 88v16" />
      </g>
      <path d="M204 72l-7-14h14z" fill="var(--mono-oxide)" />
      <g fill="var(--mono-ink)" fontFamily="var(--mono-mono)" fontSize="15" textAnchor="middle">
        <text x="204" y="46">
          453.6
        </text>
        <text x="60" y="136">
          453 g
        </text>
        <text x="300" y="136">
          454 g
        </text>
      </g>
    </svg>
  );
}
