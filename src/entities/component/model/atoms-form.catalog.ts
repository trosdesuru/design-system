import type { ComponentDoc } from "./types";

export const ATOMS_FORM_CATALOG: readonly ComponentDoc[] = [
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
