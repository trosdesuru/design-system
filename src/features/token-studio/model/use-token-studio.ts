"use client";

import * as React from "react";
import { createInitialTokenState } from "@/entities/token/model/three-tier-tokens.data";
import type {
  PrimitiveCategory,
  ThreeTierTokenState,
} from "@/entities/token/model/three-tier-tokens.types";

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const HEX_REGEX = /^#[0-9a-fA-F]{6}$/;

export type CrudErrorCode =
  | "INVALID_NAME"
  | "DUPLICATE_NAME"
  | "INVALID_HEX"
  | null;

export function useTokenStudio() {
  const [state, setState] = React.useState<ThreeTierTokenState>(() =>
    createInitialTokenState(),
  );
  const [blockedDeleteId, setBlockedDeleteId] = React.useState<string | null>(
    null,
  );

  const getDependentSemanticVars = React.useCallback(
    (primitiveId: string): string[] =>
      state.semantics
        .filter(
          (sem) => sem.lightRef === primitiveId || sem.darkRef === primitiveId,
        )
        .map((sem) => sem.cssVar),
    [state.semantics],
  );

  const createPrimitive = React.useCallback(
    (input: {
      rawName: string;
      category: PrimitiveCategory;
      hex: string;
    }): CrudErrorCode => {
      const normalizedId = input.rawName
        .trim()
        .toLowerCase()
        .replace(/^--palette-/, "");
      const normalizedHex = input.hex.trim().toLowerCase();

      if (!SLUG_REGEX.test(normalizedId)) return "INVALID_NAME";
      if (!HEX_REGEX.test(normalizedHex)) return "INVALID_HEX";
      if (state.primitives.some((item) => item.id === normalizedId)) {
        return "DUPLICATE_NAME";
      }

      setState((prev) => ({
        ...prev,
        primitives: [
          ...prev.primitives,
          {
            id: normalizedId,
            cssVar: `--palette-${normalizedId}`,
            category: input.category,
            hex: normalizedHex,
          },
        ],
      }));
      setBlockedDeleteId(null);
      return null;
    },
    [state.primitives],
  );

  const updatePrimitiveHex = React.useCallback((id: string, hex: string) => {
    const normalizedHex = hex.trim().toLowerCase();
    if (!HEX_REGEX.test(normalizedHex)) return;

    setState((prev) => ({
      ...prev,
      primitives: prev.primitives.map((item) =>
        item.id === id ? { ...item, hex: normalizedHex } : item,
      ),
    }));
  }, []);

  const renamePrimitive = React.useCallback(
    (oldId: string, rawNewName: string): CrudErrorCode => {
      const nextId = rawNewName
        .trim()
        .toLowerCase()
        .replace(/^--palette-/, "");
      if (!SLUG_REGEX.test(nextId)) return "INVALID_NAME";
      if (nextId === oldId) return null;
      if (state.primitives.some((item) => item.id === nextId)) {
        return "DUPLICATE_NAME";
      }

      setState((prev) => ({
        ...prev,
        primitives: prev.primitives.map((item) =>
          item.id === oldId
            ? { ...item, id: nextId, cssVar: `--palette-${nextId}` }
            : item,
        ),
        semantics: prev.semantics.map((sem) => ({
          ...sem,
          lightRef: sem.lightRef === oldId ? nextId : sem.lightRef,
          darkRef: sem.darkRef === oldId ? nextId : sem.darkRef,
        })),
      }));
      setBlockedDeleteId(null);
      return null;
    },
    [state.primitives],
  );

  const deletePrimitive = React.useCallback(
    (id: string): boolean => {
      const dependents = getDependentSemanticVars(id);
      if (dependents.length > 0) {
        setBlockedDeleteId(id);
        return false;
      }

      setState((prev) => ({
        ...prev,
        primitives: prev.primitives.filter((item) => item.id !== id),
      }));
      setBlockedDeleteId(null);
      return true;
    },
    [getDependentSemanticVars],
  );

  const updateSemanticRef = React.useCallback(
    (semanticId: string, mode: "light" | "dark", primitiveId: string) => {
      setState((prev) => ({
        ...prev,
        semantics: prev.semantics.map((sem) => {
          if (sem.id !== semanticId) return sem;
          return mode === "light"
            ? { ...sem, lightRef: primitiveId }
            : { ...sem, darkRef: primitiveId };
        }),
      }));
    },
    [],
  );

  const replaceState = React.useCallback((nextState: ThreeTierTokenState) => {
    setState(nextState);
    setBlockedDeleteId(null);
  }, []);

  const resetToBaseline = React.useCallback(() => {
    setState(createInitialTokenState());
    setBlockedDeleteId(null);
  }, []);

  return {
    state,
    blockedDeleteId,
    getDependentSemanticVars,
    createPrimitive,
    updatePrimitiveHex,
    renamePrimitive,
    deletePrimitive,
    updateSemanticRef,
    replaceState,
    resetToBaseline,
  };
}
