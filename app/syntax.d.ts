declare module "virtual:examples" {
  // oxlint-disable-next-line typescript/consistent-type-imports -- Relative imports in ambient modules need an import type expression.
  const examples: import("../scripts/syntax.ts").Examples;
  export default examples;
}
declare module "*?raw&syntax" {
  const tokens: string;
  export default tokens;
}
declare module "*?syntax" {
  const tokens: string;
  export default tokens;
}
