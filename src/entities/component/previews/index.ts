import { ATOMS_RENDERERS, type InteractiveRenderer } from "./atoms.previews";
import { MOLECULES_RENDERERS } from "./molecules.previews";
import { ORGANISMS_RENDERERS } from "./organisms.previews";

export type { InteractiveRenderer };

export const INTERACTIVE_RENDERERS: Record<string, InteractiveRenderer> = {
  ...ATOMS_RENDERERS,
  ...MOLECULES_RENDERERS,
  ...ORGANISMS_RENDERERS,
};
