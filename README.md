# Design System & Component Registry

Sistema de diseño atómico, escalable y personalizable construido con **Next.js 16**, **TypeScript** y **Tailwind CSS v4**. Funciona simultáneamente como **documentación interactiva** y como **registry distribuible** compatible con la CLI oficial de `shadcn`, permitiendo que proyectos independientes (como un Dashboard u otras aplicaciones) instalen y actualicen componentes como código fuente limpio.

---

## Arquitectura del proyecto

El repositorio separa estrictamente el código distribuible de la aplicación web que lo documenta y expone:

```text
design-system/
├── registry.json                    # Manifiesto maestro de componentes y dependencias
├── public/
│   └── r/                           # Artefactos JSON compilados servidos por HTTP
│
└── src/
    ├── registry/                    # NÚCLEO DISTRIBUIBLE (Diseño Atómico)
    │   ├── tokens/
    │   │   └── theme.css            # Tokens en 3 niveles (Primitivos, Semánticos, Componente)
    │   ├── lib/
    │   │   └── cn.ts                # Utilidad clsx + tailwind-merge
    │   ├── atoms/                   # Bloques indivisibles (Button, Badge, Input, Label, Separator)
    │   ├── molecules/               # Combinación de átomos (Card, StatCard, FormField, EmptyState)
    │   ├── organisms/               # Estructuras complejas (Sidebar, DataTable)
    │   └── templates/               # Layouts estructurales (DashboardShell)
    │
    ├── docs/                        # MOTOR DE DOCUMENTACIÓN Y PLAYGROUND
    │   ├── catalog.tsx              # Índice central de metadatos, props y controles
    │   ├── component-preview.tsx    # Lienzo interactivo con selector de variantes y estados
    │   ├── interactive-previews.tsx # Renderizadores dinámicos conectados al playground
    │   ├── preview-controls.ts      # Tipos serializables para controles (select, boolean, text)
    │   ├── previews.tsx             # Demos interactivas de organismos y templates
    │   ├── code-block.tsx           # Visor de código con copiado al portapapeles
    │   ├── props-table.tsx          # Tabla tipada de documentación de API/Props
    │   └── theme-toggle.tsx         # Selector de apariencia (Claro, Oscuro, Sistema)
    │
    └── app/                         # WEB EXPOSITORA (Next.js App Router)
        ├── page.tsx                 # Introducción y guía de conexión al registry
        ├── tokens/page.tsx          # Inspector visual de tokens semánticos en vivo
        └── components/[slug]/       # Documentación individual, playground y API por componente
```

---

## Sistema de Design Tokens (3 niveles)

Los estilos están gobernados mediante variables CSS nativas en `src/registry/tokens/theme.css` y mapeadas a utilidades tipadas de Tailwind v4 mediante `@theme inline`:

1. **Nivel 1 — Primitivos:** Escala neutra y cromática pura (`--neutral-*`, `--blue-*`, `--emerald-*`, `--amber-*`, `--red-*`).
2. **Nivel 2 — Semánticos:** Variables con intención funcional (`--bg-canvas`, `--bg-surface`, `--text-primary`, `--border-default`, `--accent-primary`, `--status-*`) con soporte nativo para temas **Claro**, **Oscuro** y **Sistema**.
3. **Nivel 3 — Tokens de componente:** Controlan la geometría y densidad global (`--radius-control`, `--radius-surface`, `--control-height-sm/md/lg`), permitiendo adaptar el sistema a distintas marcas sin modificar los archivos `.tsx`.

---

## Catálogo actual

| Nivel Atómico | Pieza | Descripción |
| :--- | :--- | :--- |
| **Fundamentos** | `theme` · `cn` | Variables CSS en 3 niveles, modos Claro/Oscuro y utilidad de fusión de clases |
| **Átomos** | `Button` | Disparador de acciones con 6 variantes, 4 tamaños y estado `isLoading` |
| **Átomos** | `Badge` | Indicador compacto de estados operativos y categorías |
| **Átomos** | `Input` | Campo de entrada accesible con soporte para `aria-invalid` y estados deshabilitados |
| **Átomos** | `Label` | Etiqueta tipográfica vinculable a controles de formulario |
| **Átomos** | `Separator` | Divisor estructural horizontal o vertical basado en `<hr>` semántico |
| **Moléculas** | `Card` | Superficie componible (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`) |
| **Moléculas** | `StatCard` | Tarjeta KPI con valor principal, icono opcional e indicador de tendencia |
| **Moléculas** | `FormField` | Campo completo con `Label`, `Input`, texto descriptivo y validación de errores |
| **Moléculas** | `EmptyState` | Contenedor para estados sin datos o vistas iniciales con acción principal |
| **Organismos** | `Sidebar` | Navegación lateral colapsable en escritorio, *drawer* en móvil y soporte `asChild` |
| **Organismos** | `DataTable<TData>` | Tabla genérica tipada con búsqueda en tiempo real, ordenación y paginación |
| **Templates** | `DashboardShell` | Layout estructural completo con `Sidebar`, cabecera *sticky* y área fluida |

---

## Desarrollo local

Instala las dependencias, compila los artefactos del *registry* y arranca el servidor de desarrollo:

```bash
npm install
npm run build:registry
npm run dev
```

* **Web del Design System:** `http://localhost:3000`
* **Endpoints del Registry:** `http://localhost:3000/r/<nombre>.json`

---

## Consumo desde un proyecto externo (Dashboard)

En el repositorio independiente que vaya a consumir estos componentes:

1. Registra el *namespace* del Design System en su archivo `components.json`:

```json
{
  "registries": {
    "@mi-ds": "http://localhost:3000/r/{name}.json"
  }
}
```

2. Instala los tokens base y cualquier componente mediante la CLI de `shadcn`:

```bash
npx shadcn@latest add @mi-ds/theme @mi-ds/button @mi-ds/stat-card @mi-ds/dashboard-shell
```

---

## Flujo para añadir nuevos componentes

Cada vez que el Dashboard u otro proyecto requiera una nueva pieza UI:

1. **Crear el componente** en `src/registry/<nivel>/<nombre>/<nombre>.tsx` respetando los tokens semánticos, variantes con `cva` y atributos `data-slot`.
2. **Registrar el artefacto** en `registry.json` declarando sus dependencias internas en `registryDependencies`.
3. **Compilar el registry** ejecutando `npm run build:registry`.
4. **Documentar en la web** añadiendo su ficha en `src/docs/catalog.tsx` y su renderizador en `src/docs/interactive-previews.tsx`.