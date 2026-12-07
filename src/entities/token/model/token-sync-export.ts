import type {
  ThreeTierTokenState,
  TokenSyncFormat,
} from "./three-tier-tokens.types";

export function exportTokensAsW3C(state: ThreeTierTokenState): string {
  const primitiveGroup: Record<string, { $type: "color"; $value: string }> = {};
  for (const prim of state.primitives) {
    primitiveGroup[prim.id] = {
      $type: "color",
      $value: prim.hex,
    };
  }

  const semanticLight: Record<
    string,
    { $type: "color"; $value: string; $description: string }
  > = {};
  const semanticDark: Record<
    string,
    { $type: "color"; $value: string; $description: string }
  > = {};

  for (const sem of state.semantics) {
    semanticLight[sem.id] = {
      $type: "color",
      $value: `{primitive.${sem.lightRef}}`,
      $description: sem.usageEn,
    };
    semanticDark[sem.id] = {
      $type: "color",
      $value: `{primitive.${sem.darkRef}}`,
      $description: sem.usageEn,
    };
  }

  const componentGroup: Record<
    string,
    { $type: "dimension"; $value: string; $description: string }
  > = {};
  for (const comp of state.components) {
    componentGroup[comp.id] = {
      $type: "dimension",
      $value: comp.value,
      $description: `${comp.componentScope} (${comp.utility})`,
    };
  }

  return JSON.stringify(
    {
      $schema: "https://tr.designtokens.org/format/",
      primitive: primitiveGroup,
      semantic: {
        light: semanticLight,
        dark: semanticDark,
      },
      component: componentGroup,
    },
    null,
    2,
  );
}

export function exportTokensAsFigmaStudio(state: ThreeTierTokenState): string {
  const globalSet: Record<string, { value: string; type: "color" }> = {};
  for (const prim of state.primitives) {
    globalSet[prim.id] = { value: prim.hex, type: "color" };
  }

  const lightSet: Record<string, { value: string; type: "color" }> = {};
  const darkSet: Record<string, { value: string; type: "color" }> = {};
  for (const sem of state.semantics) {
    lightSet[sem.id] = { value: `{global.${sem.lightRef}}`, type: "color" };
    darkSet[sem.id] = { value: `{global.${sem.darkRef}}`, type: "color" };
  }

  const componentSet: Record<string, { value: string; type: "dimension" }> = {};
  for (const comp of state.components) {
    componentSet[comp.id] = { value: comp.value, type: "dimension" };
  }

  return JSON.stringify(
    {
      $themes: [
        { id: "light", name: "Light", selectedTokenSets: { global: "source", light: "enabled", components: "enabled" } },
        { id: "dark", name: "Dark", selectedTokenSets: { global: "source", dark: "enabled", components: "enabled" } },
      ],
      global: globalSet,
      light: lightSet,
      dark: darkSet,
      components: componentSet,
    },
    null,
    2,
  );
}

export function exportTokensAsCss(state: ThreeTierTokenState): string {
  const primitiveLines = state.primitives.map(
    (item) => `    ${item.cssVar}: ${item.hex};`,
  );
  const lightLines = state.semantics.map(
    (item) => `    ${item.cssVar}: var(--palette-${item.lightRef});`,
  );
  const darkLines = state.semantics.map(
    (item) => `    ${item.cssVar}: var(--palette-${item.darkRef});`,
  );
  const componentLines = state.components.map(
    (item) => `    ${item.cssVar}: ${item.value};`,
  );
  const bridgeLines = [
    ...state.semantics.map((item) => {
      const bridgeKey = item.id.startsWith("bg-")
        ? `--color-${item.id.slice(3)}`
        : `--color-${item.id}`;
      return `  ${bridgeKey}: var(${item.cssVar});`;
    }),
    ...state.components.map(
      (item) => `  ${item.tailwindVar}: var(${item.cssVar});`,
    ),
  ];

  return [
    "@layer base {",
    "  :root {",
    "    /* NIVEL 1: TOKENS PRIMITIVOS */",
    ...primitiveLines,
    "",
    "    /* NIVEL 2: TOKENS SEMANTICOS (Light) */",
    ...lightLines,
    "",
    "    /* NIVEL 3: TOKENS DE COMPONENTE */",
    ...componentLines,
    "  }",
    "",
    "  .dark {",
    ...darkLines,
    "  }",
    "}",
    "",
    "@theme inline {",
    ...bridgeLines,
    "}",
  ].join("\n");
}

export function serializeThreeTierTokens(
  state: ThreeTierTokenState,
  format: TokenSyncFormat,
): string {
  if (format === "w3c") return exportTokensAsW3C(state);
  if (format === "figma-studio") return exportTokensAsFigmaStudio(state);
  return exportTokensAsCss(state);
}
