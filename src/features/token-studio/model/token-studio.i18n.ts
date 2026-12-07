import type { Locale } from "@/shared/i18n";

export interface TokenStudioCopy {
  studioTitle: string;
  studioSubtitle: string;
  resetButton: string;
  resetDoneAnnouncement: string;
  tabPrimitives: string;
  tabSemantics: string;
  tabComponents: string;
  tabSync: string;
  primitivesCountLabel: string;
  semanticsCountLabel: string;
  componentsCountLabel: string;
  addPrimitiveHeading: string;
  nameLabel: string;
  namePlaceholder: string;
  categoryLabel: string;
  categoryNeutral: string;
  categoryBrand: string;
  categoryStatus: string;
  categoryCustom: string;
  hexLabel: string;
  createButton: string;
  errorInvalidName: string;
  errorDuplicateName: string;
  errorInvalidHex: string;
  refsCountLabel: string;
  renameLabel: string;
  saveLabel: string;
  cancelLabel: string;
  deleteLabel: string;
  deleteBlockedPrefix: string;
  semanticLightLabel: string;
  semanticDarkLabel: string;
  semanticSelectAriaPrefix: string;
  componentScopeLabel: string;
  componentBridgeLabel: string;
  syncHeading: string;
  syncDescription: string;
  exportFormatLabel: string;
  formatFigmaStudio: string;
  formatW3c: string;
  formatCss: string;
  copyExportLabel: string;
  downloadExportLabel: string;
  importHeading: string;
  importPlaceholder: string;
  previewDiffButton: string;
  applyImportButton: string;
  diffAddedLabel: string;
  diffUpdatedLabel: string;
  diffUnchangedLabel: string;
  importErrorEmpty: string;
  importErrorSyntax: string;
  importErrorNoTokens: string;
  importAppliedSuccess: string;
}

const ES_COPY: TokenStudioCopy = {
  studioTitle: "Arquitectura de Tokens en 3 Niveles",
  studioSubtitle:
    "Edita primitivos (Nivel 1) con propagación automática a semánticos (Nivel 2), inspecciona tokens de componente (Nivel 3) y sincroniza en ambos sentidos con Figma.",
  resetButton: "Restaurar baseline",
  resetDoneAnnouncement: "Tokens restaurados al baseline oficial de theme.css.",
  tabPrimitives: "Nivel 1 · Primitivos (CRUD)",
  tabSemantics: "Nivel 2 · Semánticos",
  tabComponents: "Nivel 3 · Componente",
  tabSync: "Sincronización Figma / W3C",
  primitivesCountLabel: "{count} primitivos",
  semanticsCountLabel: "{count} semánticos",
  componentsCountLabel: "{count} componente",
  addPrimitiveHeading: "Nuevo token primitivo",
  nameLabel: "Identificador",
  namePlaceholder: "ej. brand-500 o sky-600",
  categoryLabel: "Escala",
  categoryNeutral: "Neutral",
  categoryBrand: "Marca",
  categoryStatus: "Estado",
  categoryCustom: "Personalizado",
  hexLabel: "Valor Hex",
  createButton: "Añadir primitivo",
  errorInvalidName: "Usa letras minúsculas, números y guiones (ej. sky-500).",
  errorDuplicateName: "Ya existe un primitivo con ese identificador.",
  errorInvalidHex: "Introduce un color hexadecimal válido (#rrggbb).",
  refsCountLabel: "{count} refs",
  renameLabel: "Renombrar",
  saveLabel: "Guardar",
  cancelLabel: "Cancelar",
  deleteLabel: "Eliminar",
  deleteBlockedPrefix: "En uso por:",
  semanticLightLabel: "Modo Light",
  semanticDarkLabel: "Modo Dark",
  semanticSelectAriaPrefix: "Primitivo para",
  componentScopeLabel: "Componentes",
  componentBridgeLabel: "Puente @theme inline",
  syncHeading: "Sincronización Bilateral (Código ↔ Figma / W3C)",
  syncDescription:
    "Exporta el árbol de 3 niveles a Figma Variables (Tokens Studio), W3C Design Tokens o CSS, o pega un JSON/CSS exportado desde Figma para previsualizar el diff y aplicarlo.",
  exportFormatLabel: "Formato de salida",
  formatFigmaStudio: "Figma / Tokens Studio JSON",
  formatW3c: "W3C Design Tokens JSON",
  formatCss: "CSS @theme inline",
  copyExportLabel: "Copiar",
  downloadExportLabel: "Descargar archivo",
  importHeading: "Importar desde Figma / W3C / CSS",
  importPlaceholder:
    'Pega aquí tu JSON de Tokens Studio / W3C (ej. {"global":{"indigo-600":{"value":"#2563eb","type":"color"}}}) o variables CSS...',
  previewDiffButton: "Analizar Diff",
  applyImportButton: "Aplicar cambios",
  diffAddedLabel: "Añadido",
  diffUpdatedLabel: "Modificado",
  diffUnchangedLabel: "Sin cambios",
  importErrorEmpty: "Pega un payload JSON o CSS antes de analizar.",
  importErrorSyntax: "El formato JSON no cumple el esquema de tokens.",
  importErrorNoTokens: "No se detectaron tokens válidos en el contenido.",
  importAppliedSuccess: "Sincronización aplicada sobre los 3 niveles.",
};

const EN_COPY: TokenStudioCopy = {
  studioTitle: "3-Tier Design Token Architecture",
  studioSubtitle:
    "Manage primitive tokens (Tier 1) with automatic cascade to semantic aliases (Tier 2), inspect component tokens (Tier 3), and sync bidirectionally with Figma.",
  resetButton: "Reset baseline",
  resetDoneAnnouncement: "Tokens restored to official theme.css baseline.",
  tabPrimitives: "Tier 1 · Primitives (CRUD)",
  tabSemantics: "Tier 2 · Semantics",
  tabComponents: "Tier 3 · Component",
  tabSync: "Figma / W3C Sync",
  primitivesCountLabel: "{count} primitives",
  semanticsCountLabel: "{count} semantics",
  componentsCountLabel: "{count} component",
  addPrimitiveHeading: "New primitive token",
  nameLabel: "Identifier",
  namePlaceholder: "e.g. brand-500 or sky-600",
  categoryLabel: "Scale",
  categoryNeutral: "Neutral",
  categoryBrand: "Brand",
  categoryStatus: "Status",
  categoryCustom: "Custom",
  hexLabel: "Hex Value",
  createButton: "Add primitive",
  errorInvalidName: "Use lowercase letters, numbers, and hyphens (e.g. sky-500).",
  errorDuplicateName: "A primitive token with that identifier already exists.",
  errorInvalidHex: "Enter a valid hexadecimal color (#rrggbb).",
  refsCountLabel: "{count} refs",
  renameLabel: "Rename",
  saveLabel: "Save",
  cancelLabel: "Cancel",
  deleteLabel: "Delete",
  deleteBlockedPrefix: "Referenced by:",
  semanticLightLabel: "Light Mode",
  semanticDarkLabel: "Dark Mode",
  semanticSelectAriaPrefix: "Primitive for",
  componentScopeLabel: "Components",
  componentBridgeLabel: "@theme inline bridge",
  syncHeading: "Bidirectional Sync (Code ↔ Figma / W3C)",
  syncDescription:
    "Export the 3-tier token graph to Figma Variables (Tokens Studio), W3C Design Tokens, or CSS, or paste JSON/CSS from Figma to inspect the diff and apply changes.",
  exportFormatLabel: "Export format",
  formatFigmaStudio: "Figma / Tokens Studio JSON",
  formatW3c: "W3C Design Tokens JSON",
  formatCss: "CSS @theme inline",
  copyExportLabel: "Copy",
  downloadExportLabel: "Download file",
  importHeading: "Import from Figma / W3C / CSS",
  importPlaceholder:
    'Paste Tokens Studio / W3C JSON (e.g. {"global":{"indigo-600":{"value":"#2563eb","type":"color"}}}) or CSS variables...',
  previewDiffButton: "Preview Diff",
  applyImportButton: "Apply changes",
  diffAddedLabel: "Added",
  diffUpdatedLabel: "Updated",
  diffUnchangedLabel: "Unchanged",
  importErrorEmpty: "Paste a JSON or CSS payload before analyzing.",
  importErrorSyntax: "JSON payload does not match a valid token schema.",
  importErrorNoTokens: "No valid tokens were detected in the payload.",
  importAppliedSuccess: "Sync applied across all 3 token tiers.",
};

export function getTokenStudioCopy(locale: Locale): TokenStudioCopy {
  return locale === "en" ? EN_COPY : ES_COPY;
}
