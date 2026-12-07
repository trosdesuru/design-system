import { ATOMS_ACTION_CATALOG } from "./atoms-action.catalog";
import { ATOMS_FORM_CATALOG } from "./atoms-form.catalog";
import type { ComponentDoc } from "./types";

export const ATOMS_CATALOG: readonly ComponentDoc[] = [
  ...ATOMS_ACTION_CATALOG,
  ...ATOMS_FORM_CATALOG,
];
