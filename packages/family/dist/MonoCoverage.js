import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { MonoTable } from "./MonoReading.js";
/** The counts carry the result, including where a comparison has no measurement. */
function Result({ score, missing }) {
    if (score == null || score.total <= 0)
        return _jsx("small", { children: missing });
    return (_jsxs("div", { className: "mono-score", children: [_jsx("span", { "aria-hidden": "true", children: _jsx("i", { style: { width: `${(100 * score.passed) / score.total}%` } }) }), _jsx("b", { children: `${score.passed} / ${score.total}` })] }));
}
export function MonoCoverage({ caption, columns, rows, missing = "Not measured", }) {
    return (_jsxs(MonoTable, { caption: caption, className: "mono-coverage", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { scope: "col", children: "Library" }), columns.map((column) => (_jsx("th", { scope: "col", children: column.label }, column.key)))] }) }), _jsx("tbody", { children: rows.map((row) => (_jsxs("tr", { "data-own": row.own, children: [_jsxs("th", { scope: "row", children: [row.label, row.detail !== undefined && _jsx("small", { children: row.detail })] }), columns.map((column) => (_jsx("td", { children: _jsx(Result, { score: row.scores[column.key], missing: missing }) }, column.key)))] }, row.id))) })] }));
}
