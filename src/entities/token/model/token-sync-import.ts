import { z } from "zod";
import type {
  PrimitiveCategory,
  ThreeTierTokenState,
  TokenDiffEntry,
  TokenImportResult,
  TokenSyncFormat,
} from "./three-tier-tokens.types";

const HEX_COLOR_REGEX = /^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/;

const TokenLeafSchema = z.object({
  $value: z.string().optional(),
  value: z.string().optional(),
});

const ImportJsonSchema = z.object({
  primitive: z.record(z.string(), TokenLeafSchema).optional(),
  global: z.record(z.string(), TokenLeafSchema).optional(),
  semantic: z
    .object({
      light: z.record(z.string(), TokenLeafSchema).optional(),
      dark: z.record(z.string(), TokenLeafSchema).optional(),
    })
    .optional(),
  light: z.record(z.string(), TokenLeafSchema).optional(),
  dark: z.record(z.string(), TokenLeafSchema).optional(),
  component: z.record(z.string(), TokenLeafSchema).optional(),
  components: z.record(z.string(), TokenLeafSchema).optional(),
});

function normalizeHex(raw: string): string | null {
  const trimmed = raw.trim();
  if (!HEX_COLOR_REGEX.test(trimmed)) return null;
  if (trimmed.length === 4) {
    const r = trimmed[1];
    const g = trimmed[2];
    const b = trimmed[3];
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return trimmed.toLowerCase();
}

function inferCategory(id: string): PrimitiveCategory {
  if (id.startsWith("neutral-")) return "neutral";
  if (id.startsWith("indigo-")) return "brand";
  if (
    id.startsWith("emerald-") ||
    id.startsWith("amber-") ||
    id.startsWith("rose-")
  ) {
    return "status";
  }
  return "custom";
}

function unwrapAlias(rawValue: string): string {
  return rawValue
    .trim()
    .replace(/^\{(?:primitive|global)\./, "")
    .replace(/\}$/, "")
    .replace(/^var\(--palette-/, "")
    .replace(/\)$/, "");
}

function parseCssEntries(rawCss: string): {
  primitives: Record<string, string>;
  components: Record<string, string>;
} {
  const primitives: Record<string, string> = {};
  const components: Record<string, string> = {};
  const varRegex = /(--[a-z0-9-]+)\s*:\s*([^;]+);/gi;
  let match = varRegex.exec(rawCss);
  while (match) {
    const varName = match[1].trim();
    const value = match[2].trim();
    if (varName.startsWith("--palette-")) {
      const hex = normalizeHex(value);
      if (hex) {
        primitives[varName.replace(/^--palette-/, "")] = hex;
      }
    } else if (
      varName.startsWith("--radius-") ||
      varName.startsWith("--control-height-")
    ) {
      components[varName.slice(2)] = value;
    }
    match = varRegex.exec(rawCss);
  }
  return { primitives, components };
}

export function parseAndDiffImport(
  rawText: string,
  currentState: ThreeTierTokenState,
): TokenImportResult {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return { ok: false, errorCode: "EMPTY_INPUT" };
  }

  let detectedFormat: TokenSyncFormat = "figma-studio";
  const incomingPrimitives: Record<string, string> = {};
  const incomingLight: Record<string, string> = {};
  const incomingDark: Record<string, string> = {};
  const incomingComponents: Record<string, string> = {};

  if (trimmed.startsWith("{")) {
    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(trimmed);
    } catch {
      return { ok: false, errorCode: "INVALID_SYNTAX" };
    }

    const validated = ImportJsonSchema.safeParse(parsedJson);
    if (!validated.success) {
      return { ok: false, errorCode: "INVALID_SYNTAX" };
    }

    const doc = validated.data;
    detectedFormat = doc.primitive || doc.semantic ? "w3c" : "figma-studio";

    const primSource = doc.primitive ?? doc.global ?? {};
    for (const [id, leaf] of Object.entries(primSource)) {
      const rawVal = leaf.$value ?? leaf.value;
      const hex = rawVal ? normalizeHex(rawVal) : null;
      if (hex) incomingPrimitives[id] = hex;
    }

    const lightSource = doc.semantic?.light ?? doc.light ?? {};
    for (const [id, leaf] of Object.entries(lightSource)) {
      const rawVal = leaf.$value ?? leaf.value;
      if (rawVal) incomingLight[id] = unwrapAlias(rawVal);
    }

    const darkSource = doc.semantic?.dark ?? doc.dark ?? {};
    for (const [id, leaf] of Object.entries(darkSource)) {
      const rawVal = leaf.$value ?? leaf.value;
      if (rawVal) incomingDark[id] = unwrapAlias(rawVal);
    }

    const compSource = doc.component ?? doc.components ?? {};
    for (const [id, leaf] of Object.entries(compSource)) {
      const rawVal = leaf.$value ?? leaf.value;
      if (rawVal) incomingComponents[id] = rawVal.trim();
    }
  } else {
    detectedFormat = "css";
    const cssData = parseCssEntries(trimmed);
    Object.assign(incomingPrimitives, cssData.primitives);
    Object.assign(incomingComponents, cssData.components);
  }

  const totalIncoming =
    Object.keys(incomingPrimitives).length +
    Object.keys(incomingLight).length +
    Object.keys(incomingDark).length +
    Object.keys(incomingComponents).length;

  if (totalIncoming === 0) {
    return { ok: false, errorCode: "NO_TOKENS_FOUND" };
  }

  const diff: TokenDiffEntry[] = [];
  const nextPrimitives = currentState.primitives.map((item) => ({ ...item }));

  for (const [id, hex] of Object.entries(incomingPrimitives)) {
    const existing = nextPrimitives.find((p) => p.id === id);
    if (!existing) {
      nextPrimitives.push({
        id,
        cssVar: `--palette-${id}`,
        category: inferCategory(id),
        hex,
      });
      diff.push({ action: "added", level: "primitive", key: id, after: hex });
    } else if (existing.hex.toLowerCase() !== hex) {
      diff.push({
        action: "updated",
        level: "primitive",
        key: id,
        before: existing.hex,
        after: hex,
      });
      existing.hex = hex;
    } else {
      diff.push({
        action: "unchanged",
        level: "primitive",
        key: id,
        after: hex,
      });
    }
  }

  const validPrimitiveIds = new Set(nextPrimitives.map((p) => p.id));
  const nextSemantics = currentState.semantics.map((sem) => {
    const nextLight =
      incomingLight[sem.id] && validPrimitiveIds.has(incomingLight[sem.id])
        ? incomingLight[sem.id]
        : sem.lightRef;
    const nextDark =
      incomingDark[sem.id] && validPrimitiveIds.has(incomingDark[sem.id])
        ? incomingDark[sem.id]
        : sem.darkRef;

    if (nextLight !== sem.lightRef || nextDark !== sem.darkRef) {
      diff.push({
        action: "updated",
        level: "semantic",
        key: sem.id,
        before: `${sem.lightRef} / ${sem.darkRef}`,
        after: `${nextLight} / ${nextDark}`,
      });
    }
    return { ...sem, lightRef: nextLight, darkRef: nextDark };
  });

  const nextComponents = currentState.components.map((comp) => {
    const nextVal = incomingComponents[comp.id];
    if (nextVal && nextVal !== comp.value) {
      diff.push({
        action: "updated",
        level: "component",
        key: comp.id,
        before: comp.value,
        after: nextVal,
      });
      return { ...comp, value: nextVal };
    }
    return { ...comp };
  });

  return {
    ok: true,
    detectedFormat,
    nextState: {
      primitives: nextPrimitives,
      semantics: nextSemantics,
      components: nextComponents,
    },
    diff,
  };
}
