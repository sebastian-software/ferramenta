export type MonoFileEntry = { path: string; status: string; selected?: boolean };
export type MonoFileTreeProps = { label: string; files: readonly MonoFileEntry[] };

type Branch = { folders: Map<string, Branch>; files: MonoFileEntry[] };
function branch(): Branch {
  return { folders: new Map(), files: [] };
}

function Entries({ node }: { node: Branch }) {
  return (
    <>
      {node.files.map(({ path, status, selected }) => (
        <li key={path} data-selected={selected ? true : undefined}>
          <code>{path}</code>
          <span>{status}</span>
        </li>
      ))}
      {Array.from(node.folders, ([name, folder]) => (
        <li key={name}>
          <strong>{name}/</strong>
          <ul>
            <Entries node={folder} />
          </ul>
        </li>
      ))}
    </>
  );
}

/** Group relative, slash-separated display paths. Callers supply the verdict for each file. */
export function MonoFileTree({ label, files }: MonoFileTreeProps) {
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
  return (
    <ul className="mono-file-tree" aria-label={label}>
      <Entries node={root} />
    </ul>
  );
}
