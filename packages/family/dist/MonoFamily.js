import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useState } from "react";
import { displayName, familyTiers, optionalRunsOnTools, plannedRunsOnTools, relationsOf, runsOnTools, STATUS_MEANING, toolHref, WORKSHOP_REFERENCES, } from "./family.js";
import { hasIdentity } from "./identity.js";
import { MonoActions, MonoProductIcon, MonoSpread } from "./MonoMagazine.js";
import { MonoInfoIcon } from "./MonoParts.js";
import { catalog, Destinations, identity } from "./MonoShowcase.js";
import { useToolFacts } from "./RegistryFacts.js";
/* The family site's overview, on the Monografie page: engines on plates or in a
   compact catalog, the applications on light cards under their own logos, and the
   workshop's two brands. Everything reads the registry; nothing is hardcoded. */
const number = new Intl.NumberFormat("en-US");
const KIND_LABEL = {
    "runs-on": "Runs on",
    "pairs-with": "Pairs with",
    carries: "Used by",
};
function joined(tools) {
    return tools.flatMap((tool, index) => [
        index === 0 ? "" : index === tools.length - 1 ? " and " : ", ",
        _jsx("a", { href: toolHref(tool), children: displayName(tool) }, tool.name),
    ]);
}
/** One sentence per kind of relation: "Used by Ferriki and Ardo." */
function Relations({ tool }) {
    const relations = relationsOf(tool);
    const optionalUsers = familyTiers().applications.filter((application) => application.optionalRunsOn?.includes(tool.name));
    if (relations.length === 0 && optionalUsers.length === 0)
        return null;
    const kinds = ["runs-on", "pairs-with", "carries"]
        .map((kind) => ({
        kind,
        tools: relations
            .filter((relation) => relation.kind === kind)
            .map((relation) => relation.tool),
    }))
        .filter((group) => group.tools.length > 0);
    return (_jsxs("p", { className: "mono-engine-relations", children: [kinds.map((group, index) => (_jsxs("span", { children: [index > 0 && " ", KIND_LABEL[group.kind], " ", joined(group.tools), "."] }, group.kind))), optionalUsers.length > 0 && (_jsxs("span", { children: [kinds.length > 0 && " ", "Optionally used by ", joined(optionalUsers), "."] }))] }));
}
function Facts({ tool }) {
    const facts = useToolFacts(tool);
    return (_jsxs("dl", { className: "mono-engine-facts", "aria-label": `${displayName(tool)} registry facts`, children: [_jsxs("div", { children: [_jsx("dt", { children: "Version" }), _jsx("dd", { children: facts.version })] }), facts.onCrates && (_jsxs("div", { children: [_jsx("dt", { children: "crates.io downloads" }), _jsx("dd", { children: number.format(facts.crateDownloads) })] }))] }));
}
/** The registry's background notes; folded behind a toggle on narrow screens. */
function EngineNotes({ name, notes }) {
    const [open, setOpen] = useState(false);
    const notesId = useId();
    return (_jsxs("div", { className: "mono-engine-more", "data-open": open ? "" : undefined, children: [_jsxs("button", { type: "button", className: "mono-note-toggle", "aria-expanded": open, "aria-controls": notesId, onClick: () => {
                    setOpen(!open);
                }, children: [_jsx(MonoInfoIcon, {}), "More about ", name] }), _jsx("dl", { className: "mono-engine-notes", id: notesId, "aria-label": `About ${name}`, children: notes.map((note) => (_jsxs("div", { children: [_jsx("dt", { children: note.title }), _jsxs("dd", { children: [note.body, " ", _jsx("a", { href: note.href, children: "Source" })] })] }, note.title))) })] }));
}
function Engine({ tool, hrefFor }) {
    if (!hasIdentity(tool.name))
        throw new Error(`Missing identity: ${tool.name}`);
    const name = displayName(tool);
    const href = hrefFor(tool);
    return (_jsxs("article", { className: "mono-engine", id: tool.name, "aria-labelledby": `${tool.name}-title`, children: [_jsx("a", { id: tool.previousName, className: "mono-engine-plate", href: href, tabIndex: -1, "aria-hidden": "true", children: _jsx("span", { className: "ferra-instrument", "data-product": tool.name }) }), _jsxs("div", { className: "mono-engine-text", children: [_jsxs("h3", { id: `${tool.name}-title`, children: [_jsx("a", { href: href, children: name }), _jsx("span", { className: "mono-engine-status", title: STATUS_MEANING[tool.status], children: tool.status })] }), _jsx("p", { className: "mono-engine-subtitle", children: tool.editorial?.subtitle ?? tool.what }), _jsx("p", { children: tool.editorial?.introduction ?? tool.does }), _jsx(Relations, { tool: tool }), _jsx(Facts, { tool: tool }), _jsxs("a", { className: "mono-engine-link", href: href, children: ["Explore ", name, tool.docs === undefined && " on GitHub"] })] }), tool.editorial !== undefined && _jsx(EngineNotes, { name: name, notes: tool.editorial.notes })] }));
}
function CatalogEntry({ tool, href }) {
    return (_jsxs("details", { className: "mono-catalog-entry", id: tool.name, name: "engines", children: [_jsxs("summary", { id: tool.previousName, children: [_jsx(MonoProductIcon, { product: identity(tool), size: 58 }), _jsx("strong", { children: displayName(tool) }), _jsx("span", { children: tool.editorial?.navigation ?? tool.job }), _jsx("span", { className: "mono-engine-status", title: STATUS_MEANING[tool.status], children: tool.status })] }), _jsxs(MonoSpread, { layout: "balanced", children: [_jsxs("div", { children: [_jsx("h3", { children: tool.what }), _jsx("p", { children: tool.editorial?.introduction ?? tool.does }), _jsx(Relations, { tool: tool }), _jsx(Facts, { tool: tool }), _jsx(MonoActions, { children: _jsx(Destinations, { tool: tool, href: href }) })] }), _jsx("div", { children: tool.editorial?.notes.map((note) => (_jsxs("div", { children: [_jsx("h3", { children: note.title }), _jsxs("p", { children: [note.body, " ", _jsx("a", { href: note.href, children: "Source\u00A0\u2197" })] })] }, note.title))) })] })] }));
}
/** Every engine in the registry, in editorial order, on plates or in a compact list. */
export function MonoEngineCatalog({ hrefFor = toolHref, collapsible = false, }) {
    useEffect(() => {
        if (!collapsible)
            return;
        function reveal() {
            const target = document.getElementById(globalThis.location.hash.slice(1));
            const entry = target?.closest("details.mono-catalog-entry");
            if (entry instanceof HTMLDetailsElement) {
                entry.open = true;
                entry.scrollIntoView();
            }
        }
        reveal();
        globalThis.addEventListener("hashchange", reveal);
        return () => {
            globalThis.removeEventListener("hashchange", reveal);
        };
    }, [collapsible]);
    if (collapsible)
        return (_jsx("div", { className: "mono-catalog", children: catalog.map((tool) => (_jsx(CatalogEntry, { tool: tool, href: hrefFor(tool) }, tool.name))) }));
    return (_jsx("div", { className: "mono-engines", children: catalog.map((tool) => (_jsx(Engine, { tool: tool, hrefFor: hrefFor }, tool.name))) }));
}
/** The applications, each on a light card under its own logo, in its own colors. */
export function MonoApplications({ engine } = {}) {
    const applications = familyTiers().applications.filter((tool) => engine === undefined || tool.runsOn?.includes(engine) === true);
    if (applications.length === 0)
        return null;
    return (_jsx("div", { className: "mono-applications", "data-filtered": engine, children: applications.map((tool) => {
            const engines = runsOnTools(tool);
            const optional = optionalRunsOnTools(tool);
            const planned = plannedRunsOnTools(tool);
            const name = displayName(tool);
            return (_jsxs("article", { className: "mono-application", children: [_jsx("span", { className: "mono-application-logo", "data-brand": tool.name, role: "img", "aria-label": name }), _jsx("h3", { children: name }), _jsxs("p", { children: [tool.what, ". ", tool.does] }), engines.length > 0 && (_jsxs("p", { className: "mono-application-runs", children: ["Runs on ", engines.map((member) => displayName(member)).join(", "), "."] })), optional.length > 0 && (_jsxs("p", { className: "mono-application-runs", children: ["Optional integration with ", joined(optional), "."] })), planned.length > 0 && (_jsxs("p", { className: "mono-application-runs", children: ["Planned: ", planned.map((member) => displayName(member)).join(", "), "."] })), _jsxs("a", { href: toolHref(tool), children: ["Explore ", name] })] }, tool.name));
        }) }));
}
/** The workshop's two brands, unchanged, on a light ground. */
export function MonoWorkshop({ children }) {
    return (_jsxs("ul", { className: "mono-workshop", children: [WORKSHOP_REFERENCES.map((reference) => (_jsx("li", { children: _jsxs("a", { href: reference.href, children: [_jsx("span", { className: "ferra-workshop-logo", "data-brand": reference.id, role: "img", "aria-label": reference.name }), _jsx("span", { children: reference.description })] }) }, reference.id))), children] }));
}
