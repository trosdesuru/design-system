import type { ComponentDoc } from "./types";

export const MOLECULES_CATALOG: readonly ComponentDoc[] = [
  {
    slug: "card",
    name: "Card",
    category: "molecules",
    description:
      "Superficie componible con cabecera, descripción, cuerpo y pie para agrupar información.",
    controls: [
      {
        type: "text",
        key: "title",
        label: "CardTitle",
        defaultValue: "Nueva integración",
      },
      { type: "boolean", key: "showBadge", label: "Badge", defaultValue: true },
      {
        type: "boolean",
        key: "showFooter",
        label: "CardFooter",
        defaultValue: true,
      },
    ],
    props: [
      {
        name: "CardHeader / CardContent / CardFooter",
        type: "React.HTMLAttributes<HTMLDivElement>",
        defaultValue: "-",
        description: "Subcomponentes estructurales con espaciado consistente.",
      },
    ],
  },
  {
    slug: "stat-card",
    name: "StatCard",
    category: "molecules",
    description:
      "Tarjeta KPI para métricas operativas con valor destacado, icono opcional y tendencia.",
    controls: [
      {
        type: "text",
        key: "title",
        label: "title",
        defaultValue: "Ingresos recurrentes",
      },
      { type: "text", key: "value", label: "value", defaultValue: "24.580 €" },
      {
        type: "select",
        key: "direction",
        label: "trend.direction",
        options: ["up", "down", "neutral"],
        defaultValue: "up",
      },
      { type: "boolean", key: "showIcon", label: "icon", defaultValue: true },
    ],
    props: [
      {
        name: "title",
        type: "string",
        defaultValue: "-",
        description: "Etiqueta descriptiva del indicador.",
      },
      {
        name: "value",
        type: "string | number",
        defaultValue: "-",
        description: "Cifra principal formateada.",
      },
      {
        name: "trend",
        type: '{ value: string; direction: "up" | "down" | "neutral"; label?: string }',
        defaultValue: "undefined",
        description: "Variación porcentual o comparativa.",
      },
    ],
  },
  {
    slug: "form-field",
    name: "FormField",
    category: "molecules",
    description:
      "Campo de formulario completo que vincula Label, Input, descripción y mensajes de error WCAG.",
    controls: [
      {
        type: "text",
        key: "label",
        label: "label",
        defaultValue: "Nombre del proyecto",
      },
      {
        type: "boolean",
        key: "required",
        label: "required",
        defaultValue: true,
      },
      { type: "boolean", key: "hasError", label: "error", defaultValue: false },
      {
        type: "boolean",
        key: "disabled",
        label: "disabled",
        defaultValue: false,
      },
    ],
    props: [
      {
        name: "label",
        type: "string",
        defaultValue: "-",
        description: "Texto de la etiqueta asociada al input.",
      },
      {
        name: "error",
        type: "string",
        defaultValue: "undefined",
        description: "Mensaje de validación anunciado con role='alert'.",
      },
      {
        name: "description",
        type: "string",
        defaultValue: "undefined",
        description: "Texto de ayuda vinculado por aria-describedby.",
      },
    ],
  },
  {
    slug: "empty-state",
    name: "EmptyState",
    category: "molecules",
    description:
      "Estado vacío estructurado para listas sin resultados o vistas iniciales sin datos.",
    controls: [
      {
        type: "text",
        key: "title",
        label: "title",
        defaultValue: "No hay registros disponibles",
      },
      {
        type: "boolean",
        key: "bordered",
        label: "bordered",
        defaultValue: true,
      },
      { type: "boolean", key: "showIcon", label: "icon", defaultValue: true },
      {
        type: "boolean",
        key: "showAction",
        label: "action",
        defaultValue: true,
      },
    ],
    props: [
      {
        name: "title",
        type: "string",
        defaultValue: "-",
        description: "Título principal del estado vacío.",
      },
      {
        name: "bordered",
        type: "boolean",
        defaultValue: "true",
        description: "Añade borde discontinuo de contenedor.",
      },
      {
        name: "action",
        type: "React.ReactNode",
        defaultValue: "undefined",
        description: "Botón o acción primaria recomendada.",
      },
    ],
  },
];
