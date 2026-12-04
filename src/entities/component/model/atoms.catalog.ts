import type { ComponentDoc } from "./types";

export const ATOMS_CATALOG: readonly ComponentDoc[] = [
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
  {
    slug: "input",
    name: "Input",
    category: "atoms",
    description:
      "Campo de entrada de texto con foco de alto contraste y soporte nativo para aria-invalid.",
    controls: [
      {
        type: "text",
        key: "placeholder",
        label: "placeholder",
        defaultValue: "Escribe aquí...",
      },
      {
        type: "boolean",
        key: "invalid",
        label: "aria-invalid",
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
        name: "type",
        type: "React.HTMLInputTypeAttribute",
        defaultValue: '"text"',
        description: "Tipo de entrada HTML nativo.",
      },
      {
        name: "aria-invalid",
        type: "boolean",
        defaultValue: "false",
        description: "Activa el borde y anillo de foco en --status-danger.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Bloquea la edición del campo.",
      },
    ],
  },
  {
    slug: "label",
    name: "Label",
    category: "atoms",
    description:
      "Etiqueta semántica vinculable a controles de formulario mediante htmlFor.",
    controls: [
      {
        type: "text",
        key: "text",
        label: "children",
        defaultValue: "Correo electrónico",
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
        name: "htmlFor",
        type: "string",
        defaultValue: "undefined",
        description: "ID del control de formulario asociado.",
      },
    ],
  },
  {
    slug: "separator",
    name: "Separator",
    category: "atoms",
    description:
      "Divisor visual y semántico horizontal o vertical con role='separator'.",
    controls: [
      {
        type: "select",
        key: "orientation",
        label: "orientation",
        options: ["horizontal", "vertical"],
        defaultValue: "horizontal",
      },
    ],
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        description: "Eje de trazado del separador.",
      },
    ],
  },
];
