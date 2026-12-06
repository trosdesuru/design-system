/**
 * Detecta los marcadores internos que Next.js 16 (`cacheComponents` +
 * `partialPrefetching`) inyecta en el entorno `Prefetch` al validar el
 * shell estático instantáneo (`instant`) de rutas dinámicas.
 */
export function isDynamicParamPlaceholder(value: string): boolean {
  return value.startsWith("%%drp:") || value.includes("__next_");
}
