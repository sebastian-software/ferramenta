import { jsx as _jsx } from "react/jsx-runtime";
/** Render tokens as text, including when a sample itself contains HTML. */
export function MonoSourceLines({ lines, marked = [] }) {
    return (_jsx("ol", { className: "mono-source-lines", children: lines.map(({ tokens }, index) => (_jsx("li", { "data-marked": marked.includes(index + 1) ? true : undefined, children: _jsx("code", { children: tokens.map(({ text, color }, column) => (_jsx("span", { style: { color }, children: text }, String(column)))) }) }, String(index + 1)))) }));
}
