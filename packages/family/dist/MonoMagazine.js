import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { displayName } from "./family.js";
import { useChoice } from "./MonoChart.js";
export function MonoMagazine({ children }) {
    return _jsx("div", { className: "mono-magazine", children: children });
}
export function MonoSpread({ children, layout = "leading", announce = false }) {
    return (_jsx("div", { className: "mono-spread", "data-layout": layout, "aria-live": announce ? "polite" : undefined, "aria-atomic": announce || undefined, children: children }));
}
export function MonoActions({ children }) {
    return _jsx("div", { className: "mono-actions", children: children });
}
export function MonoDisclosure({ summary, children }) {
    return (_jsxs("details", { children: [_jsx("summary", { children: summary }), children] }));
}
export function MonoPhotograph({ src, small, alt, placement = "wide" }) {
    const opening = placement === "opening";
    const wide = "min(90vw, 60vw + 300px, 1400px, max(144px, min(78svh, 100svh - 112px)) * 16 / 9)";
    const sizes = {
        side: "(max-width: 760px) 90vw, min(48vw, 760px)",
        wide,
        opening: `(min-width: 961px) calc(min(90vw, 60vw + 300px, 1400px, max(1000px, 150svh)) * 0.4775), ${wide}`,
    };
    return (_jsx("img", { className: "mono-photograph", "data-placement": placement, src: src, srcSet: `${small} 960w, ${src} 2160w`, sizes: sizes[placement], width: 2160, height: 1215, alt: alt, loading: opening ? "eager" : "lazy", fetchPriority: opening ? "high" : "auto" }));
}
export function MonoMagazineHero({ product, instrumentLabel, photo, title, subtitle, children, actions, kicker, picker, }) {
    return (_jsxs("div", { className: "mono-edition", children: [_jsx("div", { className: "mono-hero-art", "data-product": product, children: photo ? (_jsx(MonoPhotograph, { ...photo, alt: instrumentLabel, placement: "opening" })) : (_jsx("span", { className: "ferra-instrument", "data-product": product, role: "img", "aria-label": instrumentLabel })) }), _jsxs(MonoSpread, { announce: true, children: [_jsxs("div", { children: [kicker != null && _jsx("div", { className: "mono-folio", children: kicker }), _jsx("h1", { children: title }), _jsx("div", { className: "mono-subtitle", children: subtitle })] }), _jsxs("div", { children: [children, actions != null && _jsx(MonoActions, { children: actions })] })] }), picker] }));
}
function ChapterHead({ bridge, label, title, lead, }) {
    return (_jsxs("div", { className: "mono-chapter-head", children: [bridge != null && _jsx("p", { className: "mono-bridge", children: bridge }), _jsx("div", { className: "mono-folio", children: label }), _jsx("h2", { children: title }), lead != null && _jsx("div", { className: "mono-lead", children: lead })] }));
}
export function MonoChapter({ id, label, title, lead, bridge, photo, align = "start", tone = "paper", children, }) {
    const head = _jsx(ChapterHead, { bridge: bridge, label: label, title: title, lead: lead });
    return (_jsx("section", { className: "mono-chapter", id: id, "data-tone": tone === "sheet" ? "paper" : tone, "data-align": photo ? undefined : align, children: _jsxs("div", { className: "mono-edition", children: [photo ? (_jsxs("div", { className: "mono-photo-intro", "data-position": photo.position, children: [head, _jsx(MonoPhotograph, { src: photo.src, small: photo.small, alt: photo.alt, placement: "side" })] })) : (head), children] }) }));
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
    const { current, controls } = useChoice(label, examples, true);
    if (current === undefined)
        return null;
    return (_jsxs("div", { className: "mono-examples", children: [controls, _jsx("div", { "aria-live": "polite", "aria-atomic": "true", children: current.content })] }));
}
/** Compare registered images with the same dimensions, including by keyboard. */
export function MonoImageCompare({ alt, left, right, width, height }) {
    const [split, setSplit] = useState(50);
    return (_jsxs("figure", { className: "mono-image-compare", children: [_jsxs("div", { children: [_jsx("img", { src: right.src, alt: alt, loading: "lazy", width: width, height: height }), _jsx("img", { src: left.src, alt: "", loading: "lazy", width: width, height: height, style: { clipPath: `inset(0 ${100 - split}% 0 0)` } }), _jsx("span", { "aria-hidden": "true", style: { left: `${split}%` } }), _jsx("input", { type: "range", min: "0", max: "100", value: split, "aria-label": `Compare ${left.label} with ${right.label}`, "aria-valuetext": `${split}% ${left.label}, ${100 - split}% ${right.label}`, onChange: (event) => {
                            setSplit(event.currentTarget.valueAsNumber);
                        } })] }), _jsxs("figcaption", { children: [_jsx("a", { href: left.src, children: left.label }), _jsx("a", { href: right.src, children: right.label })] })] }));
}
