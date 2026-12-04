export interface SemanticTokenDoc {
  token: string;
  utility: string;
  usage: string;
  swatchClass: string;
}

export const SEMANTIC_TOKENS: readonly SemanticTokenDoc[] = [
  {
    token: "--bg-canvas",
    utility: "bg-canvas",
    usage: "Fondo principal de la aplicación y lienzos base.",
    swatchClass: "bg-canvas border border-border-default",
  },
  {
    token: "--bg-surface",
    utility: "bg-surface",
    usage: "Superficies elevadas: tarjetas, sidebar y cabeceras.",
    swatchClass: "bg-surface border border-border-default",
  },
  {
    token: "--bg-subtle",
    utility: "bg-subtle",
    usage: "Estados hover suaves, cabeceras de tabla y fondos secundarios.",
    swatchClass: "bg-subtle border border-border-default",
  },
  {
    token: "--accent-primary",
    utility: "bg-accent-primary",
    usage: "Acciones principales de alto contraste e ítems activos.",
    swatchClass: "bg-accent-primary",
  },
  {
    token: "--accent-brand",
    utility: "bg-accent-brand",
    usage: "Acento de marca, interruptores activos e indicadores destacados.",
    swatchClass: "bg-accent-brand",
  },
  {
    token: "--status-success",
    utility: "bg-status-success",
    usage: "Confirmaciones, estados operativos y métricas positivas.",
    swatchClass: "bg-status-success",
  },
  {
    token: "--status-warning",
    utility: "bg-status-warning",
    usage: "Alertas preventivas y estados pendientes.",
    swatchClass: "bg-status-warning",
  },
  {
    token: "--status-danger",
    utility: "bg-status-danger",
    usage: "Errores de validación, estados críticos y acciones destructivas.",
    swatchClass: "bg-status-danger",
  },
];

export interface GeometryTokenDoc {
  token: string;
  utility: string;
  description: string;
}

export const GEOMETRY_TOKENS: readonly GeometryTokenDoc[] = [
  {
    token: "--radius-control",
    utility: "rounded-control",
    description: "Radio de controles interactivos (botones, inputs, badges).",
  },
  {
    token: "--radius-surface",
    utility: "rounded-surface",
    description:
      "Radio de contenedores estructurales (cards, tablas, modales).",
  },
  {
    token: "--control-height-sm",
    utility: "h-control-sm",
    description: "Altura compacta (32px) para acciones en tablas o toolbars.",
  },
  {
    token: "--control-height-md",
    utility: "h-control-md",
    description:
      "Altura estándar (38px) para formularios y acciones principales.",
  },
  {
    token: "--control-height-lg",
    utility: "h-control-lg",
    description: "Altura ampliada (44px) para áreas táctiles o hero actions.",
  },
];
