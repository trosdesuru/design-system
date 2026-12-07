import type {
  ComponentToken,
  PrimitiveToken,
  SemanticToken,
  ThreeTierTokenState,
} from "./three-tier-tokens.types";

export const DEFAULT_PRIMITIVE_TOKENS: readonly PrimitiveToken[] = [
  { id: "neutral-0", cssVar: "--palette-neutral-0", category: "neutral", hex: "#ffffff" },
  { id: "neutral-50", cssVar: "--palette-neutral-50", category: "neutral", hex: "#fafafa" },
  { id: "neutral-100", cssVar: "--palette-neutral-100", category: "neutral", hex: "#f4f4f5" },
  { id: "neutral-200", cssVar: "--palette-neutral-200", category: "neutral", hex: "#e4e4e7" },
  { id: "neutral-300", cssVar: "--palette-neutral-300", category: "neutral", hex: "#d4d4d8" },
  { id: "neutral-400", cssVar: "--palette-neutral-400", category: "neutral", hex: "#a1a1aa" },
  { id: "neutral-500", cssVar: "--palette-neutral-500", category: "neutral", hex: "#71717a" },
  { id: "neutral-600", cssVar: "--palette-neutral-600", category: "neutral", hex: "#52525b" },
  { id: "neutral-700", cssVar: "--palette-neutral-700", category: "neutral", hex: "#3f3f46" },
  { id: "neutral-800", cssVar: "--palette-neutral-800", category: "neutral", hex: "#27272a" },
  { id: "neutral-900", cssVar: "--palette-neutral-900", category: "neutral", hex: "#18181b" },
  { id: "neutral-950", cssVar: "--palette-neutral-950", category: "neutral", hex: "#09090b" },
  { id: "indigo-500", cssVar: "--palette-indigo-500", category: "brand", hex: "#6366f1" },
  { id: "indigo-600", cssVar: "--palette-indigo-600", category: "brand", hex: "#4f46e5" },
  { id: "emerald-600", cssVar: "--palette-emerald-600", category: "status", hex: "#059669" },
  { id: "amber-600", cssVar: "--palette-amber-600", category: "status", hex: "#d97706" },
  { id: "rose-600", cssVar: "--palette-rose-600", category: "status", hex: "#e11d48" },
];

export const DEFAULT_SEMANTIC_TOKENS: readonly SemanticToken[] = [
  { id: "bg-canvas", cssVar: "--bg-canvas", lightRef: "neutral-0", darkRef: "neutral-950", utility: "bg-canvas", usageEs: "Fondo principal de la aplicación y lienzos base.", usageEn: "Primary application background and base canvases." },
  { id: "bg-surface", cssVar: "--bg-surface", lightRef: "neutral-50", darkRef: "neutral-900", utility: "bg-surface", usageEs: "Superficies elevadas: tarjetas, sidebar y cabeceras.", usageEn: "Elevated surfaces: cards, sidebar, and headers." },
  { id: "bg-subtle", cssVar: "--bg-subtle", lightRef: "neutral-100", darkRef: "neutral-800", utility: "bg-subtle", usageEs: "Estados hover suaves, cabeceras de tabla y fondos secundarios.", usageEn: "Soft hover states, table headers, and secondary fills." },
  { id: "ink-primary", cssVar: "--ink-primary", lightRef: "neutral-950", darkRef: "neutral-50", utility: "text-ink-primary", usageEs: "Tipografía principal y encabezados de máximo contraste.", usageEn: "Primary body text and high-contrast headings." },
  { id: "ink-secondary", cssVar: "--ink-secondary", lightRef: "neutral-600", darkRef: "neutral-400", utility: "text-ink-secondary", usageEs: "Descripciones, metadatos y etiquetas de apoyo.", usageEn: "Descriptions, metadata, and supporting labels." },
  { id: "ink-muted", cssVar: "--ink-muted", lightRef: "neutral-500", darkRef: "neutral-500", utility: "text-ink-muted", usageEs: "Placeholders, marcas de tiempo y texto auxiliar.", usageEn: "Placeholders, timestamps, and subtle hints." },
  { id: "border-default", cssVar: "--border-default", lightRef: "neutral-200", darkRef: "neutral-800", utility: "border-border-default", usageEs: "Bordes estructurales de tarjetas, inputs y divisores.", usageEn: "Structural borders for cards, inputs, and dividers." },
  { id: "border-strong", cssVar: "--border-strong", lightRef: "neutral-300", darkRef: "neutral-700", utility: "border-border-strong", usageEs: "Bordes activos en hover y contornos de énfasis.", usageEn: "Active hover borders and emphasized outlines." },
  { id: "accent-primary", cssVar: "--accent-primary", lightRef: "neutral-900", darkRef: "neutral-50", utility: "bg-accent-primary", usageEs: "Acciones principales de alto contraste e ítems activos.", usageEn: "High-contrast primary actions and active navigation items." },
  { id: "accent-primary-fg", cssVar: "--accent-primary-fg", lightRef: "neutral-0", darkRef: "neutral-950", utility: "text-accent-primary-fg", usageEs: "Texto e iconos sobre superficies accent-primary.", usageEn: "Foreground text and icons on accent-primary surfaces." },
  { id: "accent-brand", cssVar: "--accent-brand", lightRef: "indigo-600", darkRef: "indigo-500", utility: "bg-accent-brand", usageEs: "Acento de marca, enlaces activos e indicadores destacados.", usageEn: "Brand accent, active links, and highlighted indicators." },
  { id: "accent-brand-fg", cssVar: "--accent-brand-fg", lightRef: "neutral-0", darkRef: "neutral-0", utility: "text-accent-brand-fg", usageEs: "Texto e iconos sobre superficies accent-brand.", usageEn: "Foreground text and icons on accent-brand surfaces." },
  { id: "status-success", cssVar: "--status-success", lightRef: "emerald-600", darkRef: "emerald-600", utility: "bg-status-success", usageEs: "Confirmaciones, estados operativos y métricas positivas.", usageEn: "Confirmations, healthy states, and positive metrics." },
  { id: "status-warning", cssVar: "--status-warning", lightRef: "amber-600", darkRef: "amber-600", utility: "bg-status-warning", usageEs: "Alertas preventivas y estados pendientes.", usageEn: "Preventive alerts and pending states." },
  { id: "status-danger", cssVar: "--status-danger", lightRef: "rose-600", darkRef: "rose-600", utility: "bg-status-danger", usageEs: "Errores de validación, estados críticos y borrados.", usageEn: "Validation errors, critical states, and destructive actions." },
  { id: "status-danger-fg", cssVar: "--status-danger-fg", lightRef: "neutral-0", darkRef: "neutral-0", utility: "text-status-danger-fg", usageEs: "Texto sobre botones e insignias destructivas.", usageEn: "Foreground text on destructive buttons and badges." },
  { id: "focus-ring", cssVar: "--focus-ring", lightRef: "indigo-600", darkRef: "indigo-500", utility: "ring-focus-ring", usageEs: "Anillo de foco accesible en navegación por teclado.", usageEn: "Accessible keyboard focus ring across interactive controls." },
];

export const DEFAULT_COMPONENT_TOKENS: readonly ComponentToken[] = [
  { id: "radius-control", cssVar: "--radius-control", tailwindVar: "--radius-control", value: "0.5rem", componentScope: "Button · Input · Badge · Select", utility: "rounded-control", descriptionEs: "Radio de controles interactivos compactos (8px).", descriptionEn: "Border radius for interactive controls (8px)." },
  { id: "radius-surface", cssVar: "--radius-surface", tailwindVar: "--radius-surface", value: "0.75rem", componentScope: "Card · Dialog · DataTable · Popover", utility: "rounded-surface", descriptionEs: "Radio de contenedores estructurales y modales (12px).", descriptionEn: "Border radius for structural containers and dialogs (12px)." },
  { id: "control-height-sm", cssVar: "--control-height-sm", tailwindVar: "--height-control-sm", value: "2rem", componentScope: "Button(sm) · DataTable Toolbar", utility: "h-control-sm", descriptionEs: "Altura compacta (32px) para acciones en tablas o toolbars.", descriptionEn: "Compact height (32px) for table actions and toolbars." },
  { id: "control-height-md", cssVar: "--control-height-md", tailwindVar: "--height-control-md", value: "2.375rem", componentScope: "Button(md) · Input · SelectTrigger", utility: "h-control-md", descriptionEs: "Altura estándar (38px) para formularios y acciones base.", descriptionEn: "Standard height (38px) for forms and primary controls." },
  { id: "control-height-lg", cssVar: "--control-height-lg", tailwindVar: "--height-control-lg", value: "2.75rem", componentScope: "Button(lg) · Hero CTA", utility: "h-control-lg", descriptionEs: "Altura ampliada (44px) para áreas táctiles y hero CTAs.", descriptionEn: "Expanded height (44px) for touch targets and hero CTAs." },
];

export function createInitialTokenState(): ThreeTierTokenState {
  return {
    primitives: DEFAULT_PRIMITIVE_TOKENS.map((item) => ({ ...item })),
    semantics: DEFAULT_SEMANTIC_TOKENS.map((item) => ({ ...item })),
    components: DEFAULT_COMPONENT_TOKENS.map((item) => ({ ...item })),
  };
}

export function resolvePrimitiveHex(
  primitives: readonly PrimitiveToken[],
  primitiveId: string,
): string {
  return primitives.find((item) => item.id === primitiveId)?.hex ?? "#000000";
}
