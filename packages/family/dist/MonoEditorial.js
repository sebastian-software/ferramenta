import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { MonoPhotograph } from "./MonoMagazine.js";
import { MonoSheet } from "./MonoSpecimens.js";
/** A photograph across the whole window between two chapters. */
export function MonoInterlude({ src, small, alt }) {
    return (_jsx("figure", { className: "mono-interlude", children: _jsx("img", { src: src, srcSet: `${small} 960w, ${src} 2160w`, sizes: "100vw", width: 2160, height: 1215, alt: alt, loading: "lazy" }) }));
}
/** A specimen laid over the lower edge of a photograph, like a proof on the press bed. */
export function MonoPhotoSheet({ photo, side = "right", label, meta, children, }) {
    return (_jsxs("figure", { className: "mono-photo-sheet", "data-side": side, children: [_jsx(MonoPhotograph, { src: photo.src, small: photo.small, alt: photo.alt, placement: "side" }), _jsx(MonoSheet, { label: label, meta: meta, children: children })] }));
}
/** Text on the left with a small illustration on the right; it follows the text on phones. */
export function MonoBeside({ figure, children }) {
    return (_jsxs("div", { className: "mono-beside", children: [_jsx("div", { children: children }), _jsx("div", { className: "mono-beside-figure", children: figure })] }));
}
/** A short note beside the main thread: a label, two or three sentences and a way on. */
export function MonoAside({ label, children, links }) {
    return (_jsxs("div", { className: "mono-aside", children: [_jsx("h3", { children: label }), children, links != null && _jsx("div", { className: "mono-aside-links", children: links })] }));
}
/** Two to four `MonoAside` notes in a row; they stack on phones. */
export function MonoAsides({ children }) {
    return _jsx("div", { className: "mono-asides", children: children });
}
/** A row of facts set in large figures. Product sites only: the family page names no figures. */
export function MonoFigures({ label, items }) {
    return (_jsx("dl", { className: "mono-figures", "aria-label": label, children: items.map((item) => (_jsxs("div", { children: [_jsx("dt", { children: item.label }), _jsx("dd", { className: "mono-figure", children: item.value }), item.description != null && _jsx("dd", { children: item.description })] }, item.label))) }));
}
/** Background questions, gathered in one list instead of spread over the chapters. */
export function MonoQuestions({ items }) {
    return (_jsx("div", { className: "mono-questions", children: items.map((item) => (_jsxs("details", { children: [_jsx("summary", { children: item.question }), _jsx("div", { children: item.answer })] }, item.question))) }));
}
