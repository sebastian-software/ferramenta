import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { MonoBarChart, MonoTableView, useChoice } from "./MonoChart.js";
import { MonoMagazineHero } from "./MonoHero.js";
import { MonoActions, MonoChapter, MonoMagazine } from "./MonoMagazine.js";
import { MonoAction } from "./MonoParts.js";
import { MonoFacing, MonoSheet } from "./MonoSpecimens.js";
/** Switch a source and its rendered result together. Input is always literal text. */
export function MonoDemo({ label, inputLabel = "Input", outputLabel = "Result", examples, }) {
    const { current, controls } = useChoice(label, examples);
    if (current === undefined)
        return null;
    return (_jsxs("div", { className: "mono-demo", children: [controls, _jsxs("div", { "aria-live": "polite", "aria-atomic": "true", children: [_jsxs(MonoFacing, { flow: true, children: [_jsx(MonoSheet, { label: inputLabel, children: _jsx("pre", { children: _jsx("code", { children: current.input }) }) }), _jsx(MonoSheet, { label: outputLabel, children: current.output })] }), current.explanation] })] }));
}
/** Keep both specimens available in static HTML. A single view gives long samples more room. */
export function MonoCompare({ label, before, after }) {
    const { current, controls } = useChoice(label, [
        { value: "both", label: "Both" },
        { value: "before", label: before.label },
        { value: "after", label: after.label },
    ]);
    return (_jsxs("div", { className: "mono-compare", children: [controls, _jsxs(MonoFacing, { "data-view": current?.value, "aria-live": "polite", children: [current?.value !== "after" && (_jsx(MonoSheet, { label: before.label, meta: before.meta, children: before.content })), current?.value !== "before" && (_jsx(MonoSheet, { label: after.label, meta: after.meta, children: after.content }))] })] }));
}
function Command({ command }) {
    const [status, setStatus] = useState("");
    async function copy() {
        try {
            await navigator.clipboard.writeText(command);
            setStatus("Copied");
        }
        catch {
            setStatus("Select the command and copy it manually.");
        }
    }
    return (_jsxs("div", { className: "mono-command", children: [_jsx("code", { children: command }), _jsx("button", { type: "button", onClick: () => {
                    void copy();
                }, children: "Copy command" }), _jsx("span", { role: "status", children: status })] }));
}
export function MonoInstall({ label = "Installation command", commands }) {
    const { current, controls } = useChoice(label, commands);
    if (current === undefined)
        return null;
    return (_jsxs("div", { className: "mono-install", children: [controls, _jsx(Command, { command: current.command }, current.command), current.note != null && _jsx("div", { className: "mono-install-note", children: current.note })] }));
}
function Figures({ rows }) {
    return (_jsx(MonoTableView, { children: _jsxs("table", { className: "mono-table", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { scope: "col", children: "Library" }), _jsx("th", { scope: "col", className: "mono-num", children: "Relative time" })] }) }), _jsx("tbody", { children: rows.map((row) => (_jsxs("tr", { children: [_jsx("th", { scope: "row", children: row.label }), _jsxs("td", { className: "mono-num", children: [row.value.toFixed(2), "\u00D7"] })] }, row.id))) })] }) }));
}
/** Each workload supplies relative elapsed times, with the reference at 1×. */
export function MonoBenchmark({ title, description, conditions, source, tasks, scale = 4, ticks, }) {
    const { current, controls } = useChoice("Benchmark task", tasks);
    if (current === undefined)
        return null;
    return (_jsx("div", { className: "mono-benchmark", children: _jsx(MonoBarChart, { title: title, label: `${title}, ${current.label}`, description: description, toggles: controls, rows: current.rows, scale: scale, ticks: ticks ?? [scale / 4, scale / 2, scale * 0.75, scale], describe: (row, cut) => `${row.label} takes ${row.value.toFixed(2)}× the reference time${cut ? ", past the end of the scale" : ""}.`, conditions: _jsxs(_Fragment, { children: [_jsx("h3", { children: "How this was measured" }), conditions] }), after: _jsxs(_Fragment, { children: [source, _jsx(Figures, { rows: current.rows })] }) }) }));
}
/** One large italic line after the installation, with the way into the guide. */
function ClosingLine({ line, text, guide, }) {
    return (_jsx("section", { className: "mono-close", children: _jsxs("div", { className: "mono-edition", children: [_jsx("p", { className: "mono-close-line", children: line }), _jsxs("div", { children: [text != null && _jsx("p", { children: text }), _jsx(MonoActions, { children: _jsx(MonoAction, { primary: true, href: guide, children: "Read the guide" }) })] })] }) }));
}
/** The installation chapter: the commands and the first call lie on a scraped cast iron surface plate. */
function InstallChapter({ install, guide, links, }) {
    const { commands, label, after, ...chapter } = install;
    return (_jsxs(MonoChapter, { ...chapter, id: "install", label: label, children: [_jsxs("div", { className: "mono-bench", children: [_jsx(MonoInstall, { commands: commands }), after] }), links ?? _jsx("a", { href: guide, children: "Read the guide\u00A0\u2192" })] }));
}
/** A shared opening and installation chapter around each engine's own story. */
export function MonoProductPage({ hero, guide, install, close, children, links, }) {
    const { pitch, ...opening } = hero;
    const hasCommands = install.commands.length > 0;
    return (_jsxs(MonoMagazine, { children: [_jsx(MonoMagazineHero, { ...opening, actions: _jsxs(_Fragment, { children: [_jsx(MonoAction, { primary: true, href: hasCommands ? "#install" : guide, children: "Get started" }), hasCommands && _jsx("a", { href: guide, children: "Read the guide\u00A0\u2192" })] }), children: pitch }), children, hasCommands && _jsx(InstallChapter, { install: install, guide: guide, links: links }), close !== undefined && _jsx(ClosingLine, { ...close, guide: guide })] }));
}
