import type { ComponentDoc } from "./types";

export const ATOMS_ACTION_CATALOG: readonly ComponentDoc[] = [
  {
    slug: "button",
    name: "Button",
    category: "atoms",
    description:
      "Átomo de acción principal con variantes semánticas, tamaños gobernados por tokens y estado de carga accesible.",
    controls: [
      {
        type: "select",
        key: "variant",
        label: "variant",
        options: [
          "primary",
          "brand",
          "secondary",
          "outline",
          "ghost",
          "destructive",
        ],
        defaultValue: "primary",
      },
      {
        type: "select",
        key: "size",
        label: "size",
        options: ["sm", "md", "lg", "icon"],
        defaultValue: "md",
      },
      {
        type: "text",
        key: "label",
        label: "children",
        defaultValue: "Guardar cambios",
      },
      {
        type: "boolean",
        key: "isLoading",
        label: "isLoading",
        defaultValue: false,
      },
      {
        type: "boolean",
        key: "disabled",
        label: "disabled",
        defaultValue: false,
      },
    ],
    props: [
      {
        name: "variant",
        type: '"primary" | "brand" | "secondary" | "outline" | "ghost" | "destructive"',
        defaultValue: '"primary"',
        description: "Define la jerarquía visual y semántica de la acción.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg" | "icon"',
        defaultValue: '"md"',
        description: "Altura y relleno vinculados a --control-height-*.",
      },
      {
        name: "isLoading",
        type: "boolean",
        defaultValue: "false",
        description:
          "Muestra indicador de progreso y bloquea clics duplicados.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Deshabilita nativamente el botón.",
      },
    ],
  },
  {
    slug: "badge",
    name: "Badge",
    category: "atoms",
    description:
      "Indicador compacto de estado operativo, prioridad o categoría semántica.",
    controls: [
      {
        type: "select",
        key: "variant",
        label: "variant",
        options: ["neutral", "brand", "success", "warning", "danger"],
        defaultValue: "neutral",
      },
      {
        type: "text",
        key: "label",
        label: "children",
        defaultValue: "En servicio",
      },
    ],
    props: [
      {
        name: "variant",
        type: '"neutral" | "brand" | "success" | "warning" | "danger"',
        defaultValue: '"neutral"',
        description: "Color semántico del indicador.",
      },
    ],
  },
];
