import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
function branch() {
    return { folders: new Map(), files: [] };
}
function Entries({ node }) {
    return (_jsxs(_Fragment, { children: [node.files.map(({ path, status, selected }) => (_jsxs("li", { "data-selected": selected ? true : undefined, children: [_jsx("code", { children: path }), _jsx("span", { children: status })] }, path))), Array.from(node.folders, ([name, folder]) => (_jsxs("li", { children: [_jsxs("strong", { children: [name, "/"] }), _jsx("ul", { children: _jsx(Entries, { node: folder }) })] }, name)))] }));
}
/** Group relative, slash-separated display paths. Callers supply the verdict for each file. */
export function MonoFileTree({ label, files }) {
    const root = branch();
    for (const file of files) {
        const parts = file.path.split("/");
        const name = parts.pop() ?? "";
        let folder = root;
        for (const part of parts) {
            const child = folder.folders.get(part) ?? branch();
            folder.folders.set(part, child);
            folder = child;
        }
        folder.files.push({ ...file, path: name });
    }
    return (_jsx("ul", { className: "mono-file-tree", "aria-label": label, children: _jsx(Entries, { node: root }) }));
}
