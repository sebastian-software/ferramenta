import { jsxs as _jsxs, jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { displayName, familyTiers, toolHref, WORKSHOP } from "./family.js";
import { hasIdentity } from "./identity.js";
import { MonoMagazineHero } from "./MonoHero.js";
import { MonoToolPicker } from "./MonoMagazine.js";
import { MonoAction } from "./MonoParts.js";
export const catalog = [...familyTiers().engines].sort((a, b) => (a.editorial?.order ?? 99) - (b.editorial?.order ?? 99));
export function identity(tool) {
    if (!hasIdentity(tool.name))
        throw new Error(`Missing identity: ${tool.name}`);
    return tool.name;
}
export function Destinations({ tool, href }) {
    return (_jsxs(_Fragment, { children: [_jsxs(MonoAction, { primary: true, href: href, children: ["Explore ", displayName(tool), "\u00A0\u2197"] }), href !== tool.repo && _jsx("a", { href: tool.repo, children: "GitHub\u00A0\u2197" })] }));
}
function instrumentLabel(photo, tool) {
    if (photo)
        return photo.alt;
    return tool
        ? `${displayName(tool)} instrument for ${tool.job}`
        : "Ferramenta’s precision register with independent tools on one rail";
}
function preview(tool) {
    return (tool?.editorial?.preview ??
        tool?.does ??
        "What would make your tools feel faster? A Markdown preview that keeps up as you type, or a build that skips whole folders? Pick an engine to see how it works. Each one stands on its own.");
}
/** Keep raster imports in the bundler entry so Node consumers can still load Monografie. */
export function MonoFamilyShowcase({ photos }) {
    const [product, select] = useState("ferramenta");
    const tool = catalog.find((item) => item.name === product);
    const title = displayName(product);
    const photo = photos?.[product];
    return (_jsx(MonoMagazineHero, { product: product, photo: photo, banner: photo?.banner, instrumentLabel: instrumentLabel(photo, tool), kicker: tool ? `${tool.what} · ${tool.status}` : `Open source by ${WORKSHOP.name}`, title: title, subtitle: tool?.editorial?.subtitle ?? "Rust engines for the work behind every edit.", actions: tool ? (_jsx(Destinations, { tool: tool, href: toolHref(tool) })) : (_jsxs(_Fragment, { children: [_jsxs(MonoAction, { primary: true, href: "#engines", children: ["Explore ", catalog.length, " engines"] }), _jsx("a", { href: "#approach", children: "Our approach\u00A0\u2193" })] })), picker: _jsx(MonoToolPicker, { label: "Preview a tool", products: ["ferramenta", ...catalog.map((item) => identity(item))], value: product, onChange: (next, pointer) => {
                select(next);
                if (pointer)
                    globalThis.scrollTo({ top: 0, behavior: "instant" });
            } }), children: preview(tool) }));
}
