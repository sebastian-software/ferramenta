import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/** Keep each example beside the results, even on a narrow screen. */
export function MonoFeatureMatrix({ caption, exampleLabel, columns, rows, }) {
    return (_jsxs("table", { className: "mono-matrix", children: [_jsx("caption", { className: "mono-visually-hidden", children: caption }), _jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { scope: "col", children: "Feature" }), _jsx("th", { scope: "col", children: exampleLabel }), columns.map((column) => (_jsxs("th", { scope: "col", "data-own": column.own, children: [column.label, column.detail !== undefined && _jsx("small", { children: column.detail })] }, column.key)))] }) }), _jsx("tbody", { children: rows.map((row) => (_jsxs("tr", { children: [_jsx("th", { scope: "row", children: row.label }), _jsx("td", { children: row.example }), columns.map((column) => {
                            const result = row.support[column.key];
                            return (_jsxs("td", { className: "mono-support", "data-own": column.own, "data-yes": result, children: [_jsxs("span", { "aria-hidden": "true", children: [column.label, " "] }), result === undefined ? "Untested" : result ? "Yes" : "No"] }, column.key));
                        })] }, row.id))) })] }));
}
