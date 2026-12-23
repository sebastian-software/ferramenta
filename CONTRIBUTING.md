# Contributing

Thanks for helping improve Ferramenta. This repository contains the
`ferramenta.dev` family site and the shared `ferramenta-family` package.

## Start here

- Read [AGENTS.md](AGENTS.md) for the repository map, commands, and local
  constraints.
- The README contract shared by Ferramenta tools is in the
  [package README](packages/family/README.md#native-markdown-theme).
- Read [docs/adr/](docs/adr/README.md) before changing an established
  direction; ADRs record the decisions and their rationale.
- For security reports, follow [SECURITY.md](SECURITY.md). General support is
  covered in [SUPPORT.md](SUPPORT.md).

## Setup and checks

Use the package manager and version declared in `package.json`:

```sh
pnpm install
node -p "require('./package.json').packageManager"
```

Before pushing, run the repository validation commands:

```sh
pnpm agent:check
node scripts/check-committed-dist.mjs
pnpm verify:package
```

`pnpm agent:check` covers lint, formatting, typechecking, the site build and
tests. `pnpm verify:package` checks both the packed npm package and the files a
Git consumer receives. [CI](.github/workflows/ci.yml) also runs the
committed-dist guard and exercises the native tooling on Linux, macOS and
Windows. Repository configuration and validation are project-owned; shared
infrastructure guidance lives in
[`project-infra`](https://github.com/sebastian-software/project-infra).

## Changes and generated files

Use conventional commit messages. Tool facts come from
[`packages/family/src/family.js`](packages/family/src/family.js); do not
hardcode them in components or README tables.

The family README frames in `packages/family/markdown/` are generated. Run
`pnpm theme:write` when registry facts change, then `pnpm readme:write` for
this repository's README, which takes its frame through mdtheme. `packages/family`
ships raw TypeScript/TSX and Vanilla Extract sources directly (ADR-0007
amendment), with plain ESM `.js` + `.d.ts` for bare-Node entries (`./registry`,
`./syntax`). Run `pnpm build:package` to type-check it. Do not hand-edit
generated README frames.

Open a pull request using the repository template. Explain what changed and
why, link the relevant issue, and include the validation commands you ran.
