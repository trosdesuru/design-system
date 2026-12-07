export type TokenTier = "primitives" | "semantics" | "components";

export type PrimitiveCategory = "neutral" | "brand" | "status" | "custom";

export interface PrimitiveToken {
  id: string;
  cssVar: string;
  category: PrimitiveCategory;
  hex: string;
}

export interface SemanticToken {
  id: string;
  cssVar: string;
  lightRef: string;
  darkRef: string;
  utility: string;
  usageEs: string;
  usageEn: string;
}

export interface ComponentToken {
  id: string;
  cssVar: string;
  tailwindVar: string;
  value: string;
  componentScope: string;
  utility: string;
  descriptionEs: string;
  descriptionEn: string;
}

export interface ThreeTierTokenState {
  primitives: PrimitiveToken[];
  semantics: SemanticToken[];
  components: ComponentToken[];
}

export type TokenSyncFormat = "figma-studio" | "w3c" | "css";

export interface TokenDiffEntry {
  action: "added" | "updated" | "unchanged";
  level: "primitive" | "semantic" | "component";
  key: string;
  before?: string;
  after: string;
}

export type TokenImportResult =
  | {
      ok: true;
      detectedFormat: TokenSyncFormat;
      nextState: ThreeTierTokenState;
      diff: TokenDiffEntry[];
    }
  | {
      ok: false;
      errorCode: "EMPTY_INPUT" | "INVALID_SYNTAX" | "NO_TOKENS_FOUND";
    };
