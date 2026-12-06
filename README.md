# trosdesuru Design System (`@mi-ds`)

Sistema de diseño modular gobernado por tokens CSS de 3 niveles en **Tailwind CSS v4** y distribuido mediante un registry compatible con **shadcn CLI**, diseñado como fuente única de verdad para aplicaciones consumidoras (`Dashboard`, `Buswagen` y futuros microfrontends).

## Stack Técnico

- **Framework:** Next.js `16.4.6` (`cacheComponents: true`, `partialPrefetching: true`, Turbopack)
- **UI & Estilos:** React `19.3.0`, Tailwind CSS `4.3.3`, `class-variance-authority`, `@tabler/icons-react`
- **Distribución:** `shadcn` CLI `4.23.1` (`/r/*.json`)
- **Validación & Calidad:** TypeScript `strict: true`, Zod, ESLint (fronteras FSD y cero `any`), Vitest + React Testing Library + `vitest-axe`

---

## Inventario del Registry

| Categoría | Componentes |
| :--- | :--- |
| **Utilidades y Tokens** | `cn`, `theme` (`theme.css` encapsulado en `@layer base` + soporte multi-marca) |
| **Átomos** | `Button`, `Badge`, `Input`, `Label`, `Separator` |
| **Moléculas** | `Card`, `StatCard`, `FormField`, `EmptyState` |
| **Organismos** | `Sidebar`, `DataTable`, `Dialog`, `Select`, `Popover`, `Tabs` |
| **Templates** | `DashboardShell` |

---

## Arquitectura (FSD + Núcleo Registry Aislado)

El repositorio separa de forma estricta el **núcleo distribuible (`src/registry/`)** de la **aplicación expositora estructurada bajo Feature-Sliced Design (FSD)**:

```text
src/
├── registry/                 # NÚCLEO DISTRIBUIBLE (0 dependencias de Next.js o de docs)
│   ├── tokens/theme.css      # Tokens de 3 niveles (Primitivos, Semánticos Light/Dark, Geometría)
│   ├── lib/cn.ts             # Utilidad de fusión de clases (clsx + tailwind-merge)
│   ├── atoms/                # Button, Badge, Input, Label, Separator
│   ├── molecules/            # Card, StatCard, FormField, EmptyState
│   ├── organisms/            # Sidebar, DataTable
│   ├── templates/            # DashboardShell
│   └── schema.ts             # Contrato Zod canónico del manifiesto registry.json
│
├── proxy.ts                  # Detección de idioma (cookie / Accept-Language) y redirección /[locale]
├── app/                      # CAPA APP (Next.js App Router)
│   └── [locale]/             # Rutas localizadas (es / en) con Suspense para cacheComponents
├── views/                    # CAPA VIEWS (Orquestadores mudos: home, tokens, component-detail)
├── widgets/                  # CAPA WIDGETS (DocsShell, ComponentPlayground, PropsTable)
├── features/                 # CAPA FEATURES (playground-controls, theme-switcher, locale-switcher, copy-snippet)
├── entities/                 # CAPA ENTITIES (component, registry, token + previews aisladas)
└── shared/                   # CAPA SHARED (i18n, telemetry, error-boundary, config/env)
```
