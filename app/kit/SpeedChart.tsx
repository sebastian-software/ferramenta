import { type MonoBarRow, MonoBenchmark } from "ferramenta-family/monografie";

import { SAMPLE } from "./sample";

/* Invented figures for an invented tool: the kit never shows a real member's results. */
const SPEED: Record<string, MonoBarRow[]> = {
  convert: [
    { id: "sample", label: SAMPLE.title, sub: "Rust", value: 1, own: true },
    { id: "a", label: "Library A", sub: "Rust", value: 2.4 },
    { id: "b", label: "Library B", sub: "C", value: 0.8 },
    { id: "c", label: "Library C", sub: "Python", value: 14.2 },
  ],
  parse: [
    { id: "sample", label: SAMPLE.title, sub: "Rust", value: 1, own: true },
    { id: "a", label: "Library A", sub: "Rust", value: 1.3 },
    { id: "b", label: "Library B", sub: "C", value: 1.1 },
    { id: "c", label: "Library C", sub: "Python", value: 6.5 },
  ],
};

export function SpeedChart() {
  return (
    <MonoBenchmark
      title="Time for the same work"
      description={`${SAMPLE.title} = 1×. Shorter bars mean less time.`}
      tasks={[
        { label: "Convert", value: "convert", rows: SPEED.convert },
        { label: "Parse", value: "parse", rows: SPEED.parse },
      ]}
      conditions={
        <p>
          These are invented relative times for a fictional unit converter. On an engine site,
          describe the input, hardware and number of runs here.
        </p>
      }
      source="Illustrative data only."
    />
  );
}
