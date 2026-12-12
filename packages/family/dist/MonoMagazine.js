import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useRef, useState } from "react";
import { displayName } from "./family.js";
import { MonoSegmented } from "./MonoChart.js";
export function MonoMagazine({ children }) {
    return _jsx("div", { className: "mono-magazine", children: children });
}
function Instrument({ product, instrumentLabel, }) {
    const dialogRef = useRef(null);
    const art = (_jsx("span", { className: "ferra-instrument", "data-product": product, role: "img", "aria-label": instrumentLabel }));
    return (_jsxs(_Fragment, { children: [_jsxs("button", { className: "mono-enlarge", type: "button", "aria-haspopup": "dialog", "aria-label": `Enlarge: ${instrumentLabel}`, onClick: () => dialogRef.current?.showModal(), children: [art, _jsx("span", { "aria-hidden": "true", children: "+" })] }), _jsxs("dialog", { "aria-label": instrumentLabel, ref: dialogRef, children: [_jsx("form", { method: "dialog", children: _jsx("button", { type: "submit", children: "Close \u00D7" }) }), _jsx("div", { role: "region", "aria-label": "Enlarged instrument", tabIndex: 0, children: art })] })] }));
}
export function MonoMagazineHero({ product, instrumentLabel, title, subtitle, children, actions, kicker, picker, }) {
    return (_jsxs("div", { className: "mono-edition", children: [_jsx(Instrument, { product: product, instrumentLabel: instrumentLabel }), _jsxs("div", { className: "mono-spread", "aria-live": "polite", "aria-atomic": "true", children: [_jsxs("div", { children: [kicker != null && _jsx("div", { className: "mono-folio", children: kicker }), _jsx("h1", { children: title }), _jsx("div", { className: "mono-subtitle", children: subtitle })] }), _jsxs("div", { children: [children, actions != null && _jsx("div", { className: "mono-actions", children: actions })] })] }), picker] }));
}
export function MonoChapter({ id, label, title, lead, tone = "paper", children, }) {
    return (_jsx("section", { className: "mono-chapter", id: id, "data-tone": tone, children: _jsxs("div", { className: "mono-edition", children: [_jsx("div", { className: "mono-folio", children: label }), _jsxs("div", { className: "mono-spread", children: [_jsx("h2", { children: title }), _jsx("div", { children: lead })] }), children] }) }));
}
export function MonoProductIcon({ product, size = 72 }) {
    return (_jsx("span", { "aria-hidden": "true", className: "mono-product-icon", "data-product": product === "ferrixel" ? "ferrisma" : product, "data-art": size < 48 ? 32 : 128, style: { width: size, height: size } }));
}
export function MonoToolPicker({ label, products, value, onChange }) {
    return (_jsx("div", { role: "group", "aria-label": label, className: "mono-tool-picker", children: products.map((product) => (_jsxs("button", { type: "button", "aria-pressed": value === product, onClick: (event) => {
                onChange(product, event.detail > 0);
            }, children: [_jsx(MonoProductIcon, { product: product }), displayName(product)] }, product))) }));
}
export function MonoExampleSwitch({ label, examples }) {
    const [selected, setSelected] = useState();
    const current = examples.find((example) => example.value === selected) ?? examples.at(0);
    if (current === undefined)
        return null;
    return (_jsxs("div", { className: "mono-examples", children: [_jsx(MonoSegmented, { label: label, options: examples.map(({ label: caption, value }) => ({ label: caption, value })), value: current.value, onChange: setSelected }), _jsx("div", { "aria-live": "polite", "aria-atomic": "true", children: current.content })] }));
}
