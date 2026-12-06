import { ATOMS_CATALOG } from "./atoms.catalog";
import { MOLECULES_CATALOG } from "./molecules.catalog";
import { ORGANISMS_CATALOG } from "./organisms.catalog";
import type { ComponentCategory, ComponentDoc } from "./types";

export const COMPONENT_CATALOG: readonly ComponentDoc[] = [
  ...ATOMS_CATALOG,
  ...MOLECULES_CATALOG,
  ...ORGANISMS_CATALOG,
  {
    slug: "dialog",
    name: "Dialog",
    category: "organisms",
    description:
      "Ventana modal accesible con bloqueo de foco, backdrop y cierre por Escape.",
    controls: [
      {
        key: "title",
        type: "text",
        label: "DialogTitle",
        defaultValue: "Confirmar asignación",
      },
      {
        key: "description",
        type: "text",
        label: "DialogDescription",
        defaultValue:
          "Esta acción actualizará el turno operativo en tiempo real.",
      },
    ],
    props: [
      {
        name: "open",
        type: "boolean",
        defaultValue: "undefined",
        description: "Estado controlado de apertura del diálogo.",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        defaultValue: "undefined",
        description: "Callback invocado al abrir o cerrar el modal.",
      },
      {
        name: "closeLabel",
        type: "string",
        defaultValue: '"Cerrar"',
        description:
          "Etiqueta accesible (aria-label) del botón superior de cierre.",
      },
    ],
  },
  {
    slug: "select",
    name: "Select",
    category: "organisms",
    description:
      "Selector desplegable accesible con navegación por teclado, grupos y estados de validación.",
    controls: [
      {
        key: "disabled",
        type: "boolean",
        label: "disabled",
        defaultValue: false,
      },
      {
        key: "invalid",
        type: "boolean",
        label: "aria-invalid",
        defaultValue: false,
      },
    ],
    props: [
      {
        name: "value",
        type: "string",
        defaultValue: "undefined",
        description: "Valor seleccionado en modo controlado.",
      },
      {
        name: "defaultValue",
        type: "string",
        defaultValue: "undefined",
        description: "Valor inicial seleccionado en modo no controlado.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Deshabilita la apertura e interacción con el selector.",
      },
    ],
  },
  {
    slug: "popover",
    name: "Popover",
    category: "organisms",
    description:
      "Contenedor flotante anclado a un disparador con posicionamiento inteligente y gestión de foco.",
    controls: [
      {
        key: "align",
        type: "select",
        label: "align",
        options: ["start", "center", "end"],
        defaultValue: "center",
      },
    ],
    props: [
      {
        name: "align",
        type: '"start" | "center" | "end"',
        defaultValue: '"center"',
        description:
          "Alineación horizontal de PopoverContent respecto al disparador.",
      },
      {
        name: "sideOffset",
        type: "number",
        defaultValue: "6",
        description: "Separación en píxeles respecto al disparador.",
      },
    ],
  },
  {
    slug: "tabs",
    name: "Tabs",
    category: "organisms",
    description:
      "Navegación por pestañas accesible con soporte de teclado WAI-ARIA y paneles dinámicos.",
    controls: [
      {
        key: "defaultValue",
        type: "select",
        label: "defaultValue",
        options: ["resumen", "telemetria", "historial"],
        defaultValue: "resumen",
      },
    ],
    props: [
      {
        name: "defaultValue",
        type: "string",
        defaultValue: "undefined",
        description: "Identificador de la pestaña activa inicialmente.",
      },
      {
        name: "value",
        type: "string",
        defaultValue: "undefined",
        description: "Identificador de la pestaña activa en modo controlado.",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        defaultValue: "undefined",
        description: "Callback disparado al cambiar la pestaña activa.",
      },
    ],
  },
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
    molecules: COMPONENT_CATALOG.filter(
      (item) => item.category === "molecules",
    ),
    organisms: COMPONENT_CATALOG.filter(
      (item) => item.category === "organisms",
    ),
    templates: COMPONENT_CATALOG.filter(
      (item) => item.category === "templates",
    ),
  };
}
