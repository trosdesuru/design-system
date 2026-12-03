import { ATOMS_CATALOG } from "./atoms.catalog";
import { MOLECULES_CATALOG } from "./molecules.catalog";
import { ORGANISMS_CATALOG } from "./organisms.catalog";
import type { ComponentCategory, ComponentDoc } from "./types";

export const COMPONENT_CATALOG: readonly ComponentDoc[] = [
  ...ATOMS_CATALOG,
  ...MOLECULES_CATALOG,
  ...ORGANISMS_CATALOG,
];

export function getComponentBySlug(slug: string): ComponentDoc | undefined {
  return COMPONENT_CATALOG.find((item) => item.slug === slug);
}

export function getComponentsByCategory(): Record<
  ComponentCategory,
  ComponentDoc[]
> {
  return {
    atoms: COMPONENT_CATALOG.filter((item) => item.category === "atoms"),
    molecules: COMPONENT_CATALOG.filter((item) => item.category === "molecules"),
    organisms: COMPONENT_CATALOG.filter((item) => item.category === "organisms"),
    templates: COMPONENT_CATALOG.filter((item) => item.category === "templates"),
  };
}
