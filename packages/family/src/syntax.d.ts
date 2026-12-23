export type SyntaxThemeRule = {
  scope: string;
  settings: { foreground: string; fontStyle: string };
};

export type SyntaxTheme = {
  name: string;
  type: "dark" | "light";
  fg: string;
  bg: string;
  tokenColors: SyntaxThemeRule[];
};

export declare const paperTheme: SyntaxTheme;
export declare const foundryTheme: SyntaxTheme;
