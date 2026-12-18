import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { MonoActions, MonoSpread } from "./MonoMagazine.js";
function HeroFigures({ figures }) {
    return (_jsx("ul", { className: "mono-hero-figures", children: figures.map((figure) => (_jsx("li", { children: _jsxs("a", { href: figure.href, children: [_jsx("b", { children: figure.value }), _jsx("span", { children: figure.label })] }) }, figure.href))) }));
}
/** The banner master when there is one; otherwise the opening photograph, faded in from the right. */
function BannerPhoto({ photo, banner, alt, }) {
    const source = banner
        ? { ...banner, set: `${banner.small} 1280w, ${banner.src} 2880w`, width: 2880, height: 1234 }
        : { ...photo, set: `${photo.small} 960w, ${photo.src} 2160w`, width: 2160, height: 1215 };
    return (_jsx("img", { className: "mono-banner-photo", src: source.src, srcSet: source.set, sizes: "100vw", width: source.width, height: source.height, alt: alt, fetchPriority: "high" }));
}
/**
 * A photograph opens as a banner across the window: the promise is the page's
 * heading, set in light letters on the photograph's dark left side, and the product's
 * name leads the line above it.
 */
function BannerHero({ product, photo, banner, instrumentLabel, title, subtitle, children, actions, kicker, picker, figures, }) {
    const hasFigures = figures !== undefined && figures.length > 0;
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "mono-banner", "data-product": product, "data-source": banner ? "banner" : "photo", children: [_jsx(BannerPhoto, { photo: photo, banner: banner, alt: instrumentLabel }), _jsx("div", { className: "mono-banner-in", children: _jsxs("div", { className: "mono-banner-copy", "aria-live": "polite", "aria-atomic": true, children: [_jsxs("p", { className: "mono-folio", children: [_jsx("strong", { children: title }), kicker != null && _jsx("span", { "aria-hidden": "true", children: " \u00B7 " }), kicker] }), _jsx("h1", { children: subtitle }), _jsx("div", { className: "mono-banner-pitch", children: children }), actions != null && _jsx(MonoActions, { children: actions })] }) })] }), (hasFigures || picker != null) && (_jsxs("div", { className: "mono-edition mono-hero-after", children: [hasFigures && _jsx(HeroFigures, { figures: figures }), picker] }))] }));
}
/** The opening: a photograph as a banner, or the member's instrument as a plate above the title. */
export function MonoMagazineHero({ product, photo, ...props }) {
    if (photo)
        return _jsx(BannerHero, { product: product, photo: photo, ...props });
    const { instrumentLabel, title, subtitle, children, actions, kicker, picker } = props;
    return (_jsxs("div", { className: "mono-edition", children: [_jsx("div", { className: "mono-hero-art", "data-product": product, children: _jsx("span", { className: "ferra-instrument", "data-product": product, role: "img", "aria-label": instrumentLabel }) }), _jsxs(MonoSpread, { announce: true, children: [_jsxs("div", { children: [kicker != null && _jsx("div", { className: "mono-folio", children: kicker }), _jsx("h1", { children: title }), _jsx("div", { className: "mono-subtitle", children: subtitle })] }), _jsxs("div", { children: [children, actions != null && _jsx(MonoActions, { children: actions })] })] }), picker] }));
}
