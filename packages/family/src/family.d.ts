export type FamilyStatus = "alpha" | "beta" | "early" | "stable";

export type FamilyRegistry = "crates" | "npm";

export type FamilyRole = "application" | "engine";

export type FamilyLineage =
  | {
      buildsOn: string;
      succeeds?: never;
      runsOn?: never;
      optionalRunsOn?: never;
      plannedRunsOn?: never;
    }
  | {
      runsOn: string[];
      optionalRunsOn?: string[];
      plannedRunsOn?: string[];
      succeeds?: never;
      buildsOn?: never;
    }
  | {
      succeeds: string;
      buildsOn?: never;
      runsOn?: never;
      optionalRunsOn?: never;
      plannedRunsOn?: never;
    };

export type FamilyBrand = {
  color: string;
  onColor: string;
};

export type FamilyEditorialNote = { title: string; body: string; href: string };

export type FamilyEditorial = {
  order: number;
  navigation: string;
  subtitle: string;
  preview?: string;
  introduction: string;
  notes: [FamilyEditorialNote, ...FamilyEditorialNote[]];
};

export type FamilyTool = {
  name: string;
  previousName?: string;
  what: string;
  job: string;
  editorial?: FamilyEditorial;
  does: string;
  audience: string;
  proof: string;
  evidence: string;
  version: string;
  packages?: Partial<Record<FamilyRegistry, string>>;
  status: FamilyStatus;
  role?: FamilyRole;
  uses?: string[];
  pairsWith?: string[];
  brand?: FamilyBrand;
  repo: string;
  docs?: string;
} & FamilyLineage;

export type FamilyRelation = {
  kind: "carries" | "pairs-with" | "runs-on";
  tool: FamilyTool;
};

export declare const FAMILY_SITE: string;
export declare const family: FamilyTool[];
export declare const WORKSHOP: {
  readonly name: "Sebastian Software";
  readonly company: "Sebastian Software GmbH";
  readonly place: "Mainz, Germany";
  readonly imprint: "https://sebastian-software.com/imprint";
  readonly privacy: "https://sebastian-software.com/privacy-policy";
  readonly source: "https://github.com/sebastian-software";
  readonly openSource: "https://oss.sebastian-software.com";
  readonly consulting: "https://sebastian-consulting.com";
};
export declare const WORKSHOP_REFERENCES: readonly [
  {
    readonly id: "software";
    readonly name: "Sebastian Software";
    readonly href: "https://oss.sebastian-software.com";
    readonly description: string;
    readonly action: string;
  },
  {
    readonly id: "consulting";
    readonly name: "Sebastian Consulting";
    readonly href: "https://sebastian-consulting.com";
    readonly description: string;
    readonly action: string;
  },
];
export declare const STATUS_MEANING: Record<FamilyStatus, string>;
export declare const STATUS_ORDER: FamilyStatus[];

export declare function packageName(tool: FamilyTool, registry: FamilyRegistry): string;
export declare function toolHref(tool: FamilyTool): string;
export declare function leadsToRepo(tool: FamilyTool): boolean;
export declare function displayName(tool: FamilyTool | string): string;
export declare function whatLabel(tool: FamilyTool): string;
export declare function runsOnTools(tool: FamilyTool): FamilyTool[];
export declare function optionalRunsOnTools(tool: FamilyTool): FamilyTool[];
export declare function plannedRunsOnTools(tool: FamilyTool): FamilyTool[];
export declare function isSuccessor(tool: FamilyTool): boolean;
export declare function isEngine(tool: FamilyTool): boolean;
export declare function relatedTools(current?: string): FamilyTool[];
export declare function familyTiers(current?: string): {
  engines: FamilyTool[];
  applications: FamilyTool[];
};
export declare function relationsOf(tool: FamilyTool): FamilyRelation[];
