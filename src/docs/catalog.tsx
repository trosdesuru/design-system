import type { PropDefinition } from "@/docs/props-table";
import type { PreviewControl } from "@/docs/preview-controls";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export type AtomicLevel = "atom" | "molecule" | "organism" | "template";

export interface ComponentDoc {
  slug: string;
  name: string;
  level: AtomicLevel;
  description: string;
  installCommand: string;
  usageCode: string;
  props?: PropDefinition[];
  controls?: PreviewControl[];
}

export const COMPONENT_CATALOG: ComponentDoc[] = [
  {
    slug: "button",
    name: "Button",
    level: "atom",
    description:
      "Elemento disparador de acciones con variantes semánticas, tamaños normalizados y estado de carga integrado.",
    installCommand: "npx shadcn@latest add http://localhost:3000/r/button.json",
    usageCode: `<Button variant="primary">Guardar</Button>
<Button variant="brand">Publicar</Button>
<Button variant="outline">Cancelar</Button>
<Button variant="destructive">Eliminar</Button>
<Button isLoading>Procesando</Button>`,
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
      {
        type: "text",
        key: "label",
        label: "children",
        defaultValue: "Guardar cambios",
      },
    ],
    props: [
      {
        name: "variant",
        type: '"primary" | "brand" | "secondary" | "outline" | "ghost" | "destructive"',
        defaultValue: '"primary"',
        description: "Define la jerarquía visual y semántica del botón.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg" | "icon"',
        defaultValue: '"md"',
        description:
          "Controla la altura y espaciado interno según los tokens de control.",
      },
      {
        name: "isLoading",
        type: "boolean",
        defaultValue: "false",
        description:
          "Muestra un indicador giratorio y bloquea la interacción automáticamente.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Deshabilita el botón y aplica opacidad reducida.",
      },
    ],
  },
  {
    slug: "badge",
    name: "Badge",
    level: "atom",
    description:
      "Etiqueta compacta para comunicar estados operativos, categorías o conteos.",
    installCommand: "npx shadcn@latest add http://localhost:3000/r/badge.json",
    usageCode: `<Badge variant="neutral">Borrador</Badge>
<Badge variant="brand">Nuevo</Badge>
<Badge variant="success">Activo</Badge>
<Badge variant="warning">Pendiente</Badge>
<Badge variant="danger">Error</Badge>`,
    controls: [
      {
        type: "select",
        key: "variant",
        label: "variant",
        options: ["neutral", "brand", "success", "warning", "danger"],
        defaultValue: "brand",
      },
      {
        type: "text",
        key: "label",
        label: "children",
        defaultValue: "Operativo",
      },
    ],
    props: [
      {
        name: "variant",
        type: '"neutral" | "brand" | "success" | "warning" | "danger"',
        defaultValue: '"neutral"',
        description: "Color semántico de fondo y texto asociado al estado.",
      },
    ],
  },
  {
    slug: "input",
    name: "Input",
    level: "atom",
    description:
      "Campo de entrada de texto conectado a los tokens de altura, borde y anillo de foco.",
    installCommand: "npx shadcn@latest add http://localhost:3000/r/input.json",
    usageCode: `<Input placeholder="Nombre del proyecto..." />
<Input aria-invalid="true" defaultValue="Valor inválido" />
<Input disabled placeholder="Deshabilitado" />`,
    controls: [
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
      {
        type: "text",
        key: "placeholder",
        label: "placeholder",
        defaultValue: "Escribe un valor...",
      },
    ],
    props: [
      {
        name: "type",
        type: "React.HTMLInputTypeAttribute",
        defaultValue: '"text"',
        description:
          "Tipo nativo del campo HTML (text, email, password, number, etc.).",
      },
      {
        name: "aria-invalid",
        type: 'boolean | "true" | "false"',
        defaultValue: "undefined",
        description:
          "Activa el borde y anillo de foco en color de error semántico.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Impide la edición del campo.",
      },
    ],
  },
  {
    slug: "label",
    name: "Label",
    level: "atom",
    description: "Etiqueta tipográfica vinculable a controles de entrada.",
    installCommand: "npx shadcn@latest add http://localhost:3000/r/label.json",
    usageCode: `<div className="flex flex-col gap-2">
  <Label htmlFor="email">Correo electrónico</Label>
  <Input id="email" type="email" placeholder="nombre@empresa.com" />
</div>`,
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
        label: "Estado deshabilitado",
        defaultValue: false,
      },
    ],
    props: [
      {
        name: "htmlFor",
        type: "string",
        description:
          "ID del elemento de formulario asociado para mejorar accesibilidad y área de clic.",
      },
    ],
  },
  {
    slug: "separator",
    name: "Separator",
    level: "atom",
    description:
      "Divisor estructural horizontal o vertical basado en el borde semántico.",
    installCommand:
      "npx shadcn@latest add http://localhost:3000/r/separator.json",
    usageCode: `<div className="space-y-3">
  <p className="text-sm">Sección superior</p>
  <Separator />
  <p className="text-sm">Sección inferior</p>
</div>`,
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
        description: "Dirección del divisor estructural (<hr> nativo).",
      },
    ],
  },
  {
    slug: "card",
    name: "Card",
    level: "molecule",
    description:
      "Superficie modular compuesta por cabecera, título, descripción, contenido y pie.",
    installCommand: "npx shadcn@latest add http://localhost:3000/r/card.json",
    usageCode: `<Card className="max-w-md">
  <CardHeader>
    <CardTitle>Nueva integración</CardTitle>
    <CardDescription>Conecta tu repositorio con el registry.</CardDescription>
  </CardHeader>
  <CardContent>
    <Input placeholder="https://tu-dominio.com" />
  </CardContent>
  <CardFooter className="justify-end">
    <Button variant="outline">Cancelar</Button>
    <Button variant="primary">Guardar</Button>
  </CardFooter>
</Card>`,
    controls: [
      {
        type: "text",
        key: "title",
        label: "CardTitle",
        defaultValue: "Nueva integración",
      },
      {
        type: "boolean",
        key: "showBadge",
        label: "Mostrar Badge",
        defaultValue: true,
      },
      {
        type: "boolean",
        key: "showFooter",
        label: "Mostrar CardFooter",
        defaultValue: true,
      },
    ],
    props: [
      {
        name: "className",
        type: "string",
        description:
          "Clases adicionales fusionadas con cn() en Card, CardHeader, CardTitle, CardDescription, CardContent o CardFooter.",
      },
    ],
  },
  {
    slug: "stat-card",
    name: "StatCard",
    level: "molecule",
    description:
      "Tarjeta de métrica clave (KPI) con soporte para icono, variación porcentual y tendencia semántica.",
    installCommand:
      "npx shadcn@latest add http://localhost:3000/r/stat-card.json",
    usageCode: `<StatCard
  title="Ingresos mensuales"
  value="24.580 €"
  icon={<IconCurrencyEuro className="size-4" />}
  trend={{ value: "+12.5%", direction: "up", label: "vs. mes anterior" }}
/>`,
    controls: [
      {
        type: "select",
        key: "direction",
        label: "trend.direction",
        options: ["up", "down", "neutral"],
        defaultValue: "up",
      },
      {
        type: "boolean",
        key: "showIcon",
        label: "Mostrar icon",
        defaultValue: true,
      },
      {
        type: "text",
        key: "title",
        label: "title",
        defaultValue: "Ingresos recurrentes",
      },
      {
        type: "text",
        key: "value",
        label: "value",
        defaultValue: "24.580 €",
      },
    ],
    props: [
      {
        name: "title",
        type: "string",
        required: true,
        description: "Nombre de la métrica mostrada en la cabecera.",
      },
      {
        name: "value",
        type: "string | number",
        required: true,
        description: "Valor principal formateado del KPI.",
      },
      {
        name: "icon",
        type: "React.ReactNode",
        description: "Icono decorativo situado en la esquina superior derecha.",
      },
      {
        name: "trend",
        type: '{ value: string; direction: "up" | "down" | "neutral"; label?: string }',
        description:
          "Configuración del badge de variación porcentual y dirección.",
      },
      {
        name: "description",
        type: "string",
        description:
          "Texto secundario alternativo cuando no se define trend.label.",
      },
    ],
  },
  {
    slug: "form-field",
    name: "FormField",
    level: "molecule",
    description:
      "Campo de formulario accesible que enlaza etiqueta, input, texto descriptivo y validación de errores.",
    installCommand:
      "npx shadcn@latest add http://localhost:3000/r/form-field.json",
    usageCode: `<FormField
  label="Nombre de la organización"
  placeholder="Ej. Moventis Tech"
  description="Visible en facturas y reportes."
  required
/>`,
    controls: [
      {
        type: "boolean",
        key: "required",
        label: "required",
        defaultValue: true,
      },
      {
        type: "boolean",
        key: "hasError",
        label: "Simular error",
        defaultValue: false,
      },
      {
        type: "boolean",
        key: "disabled",
        label: "disabled",
        defaultValue: false,
      },
      {
        type: "text",
        key: "label",
        label: "label",
        defaultValue: "Nombre del proyecto",
      },
    ],
    props: [
      {
        name: "label",
        type: "string",
        required: true,
        description: "Texto de la etiqueta vinculada automáticamente al input.",
      },
      {
        name: "description",
        type: "string",
        description:
          "Texto de ayuda mostrado debajo del campo cuando no hay error.",
      },
      {
        name: "error",
        type: "string",
        description: "Mensaje de validación; activa aria-invalid y rol alert.",
      },
      {
        name: "required",
        type: "boolean",
        defaultValue: "false",
        description:
          "Añade indicador visual obligatorio y atributo HTML required.",
      },
      {
        name: "containerClassName",
        type: "string",
        description:
          "Clases personalizadas para el contenedor externo del campo.",
      },
    ],
  },
  {
    slug: "empty-state",
    name: "EmptyState",
    level: "molecule",
    description:
      "Contenedor centrado para estados sin datos, resultados vacíos o flujos de bienvenida.",
    installCommand:
      "npx shadcn@latest add http://localhost:3000/r/empty-state.json",
    usageCode: `<EmptyState
  icon={<IconFolderOff className="size-6" />}
  title="No hay proyectos creados"
  description="Crea tu primer espacio de trabajo para empezar a monitorizar métricas."
  action={<Button variant="primary">Crear proyecto</Button>}
/>`,
    controls: [
      {
        type: "boolean",
        key: "bordered",
        label: "bordered",
        defaultValue: true,
      },
      {
        type: "boolean",
        key: "showIcon",
        label: "Mostrar icon",
        defaultValue: true,
      },
      {
        type: "boolean",
        key: "showAction",
        label: "Mostrar action",
        defaultValue: true,
      },
      {
        type: "text",
        key: "title",
        label: "title",
        defaultValue: "No hay registros disponibles",
      },
    ],
    props: [
      {
        name: "title",
        type: "string",
        required: true,
        description: "Mensaje principal del estado vacío.",
      },
      {
        name: "description",
        type: "string",
        description: "Explicación secundaria o guía de siguiente paso.",
      },
      {
        name: "icon",
        type: "React.ReactNode",
        description:
          "Elemento gráfico superior dentro de un contenedor circular.",
      },
      {
        name: "action",
        type: "React.ReactNode",
        description:
          "Botón o grupo de acciones principales para revertir el estado vacío.",
      },
      {
        name: "bordered",
        type: "boolean",
        defaultValue: "true",
        description: "Muestra el borde discontinuo perimetral.",
      },
    ],
  },
  {
    slug: "sidebar",
    name: "Sidebar",
    level: "organism",
    description:
      "Navegación lateral componible con estado colapsable en escritorio, drawer accesible en móvil y soporte asChild para enlaces.",
    installCommand:
      "npx shadcn@latest add http://localhost:3000/r/sidebar.json",
    usageCode: `<SidebarProvider>
  <Sidebar>
    <SidebarHeader>ACME CORP</SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Principal</SidebarGroupLabel>
        <SidebarItem icon={<IconLayoutDashboard />} active>
          Resumen
        </SidebarItem>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
</SidebarProvider>`,
    controls: [
      {
        type: "boolean",
        key: "defaultCollapsed",
        label: "defaultCollapsed",
        defaultValue: false,
      },
    ],
    props: [
      {
        name: "defaultCollapsed",
        type: "boolean",
        defaultValue: "false",
        description:
          "Prop de SidebarProvider para iniciar colapsada en escritorio.",
      },
      {
        name: "icon",
        type: "React.ReactNode",
        description:
          "Prop de SidebarItem para el icono alineado a la izquierda.",
      },
      {
        name: "active",
        type: "boolean",
        defaultValue: "false",
        description:
          "Prop de SidebarItem que resalta la ruta o sección activa.",
      },
      {
        name: "badge",
        type: "React.ReactNode",
        description:
          "Prop de SidebarItem para indicadores numéricos o de estado.",
      },
      {
        name: "asChild",
        type: "boolean",
        defaultValue: "false",
        description:
          "Delega el renderizado al elemento hijo (por ejemplo, <Link>).",
      },
    ],
  },
  {
    slug: "data-table",
    name: "DataTable",
    level: "organism",
    description:
      "Tabla de datos genérica fuertemente tipada (DataTable<TData>) con filtrado en tiempo real, ordenación por columnas, celdas personalizadas y paginación.",
    installCommand:
      "npx shadcn@latest add http://localhost:3000/r/data-table.json",
    usageCode: `const columns: ColumnDef<User>[] = [
  { id: "name", header: "Nombre", accessorKey: "name", sortable: true },
  { id: "status", header: "Estado", cell: (row) => <Badge>{row.status}</Badge> },
];

<DataTable
  data={users}
  columns={columns}
  searchKey="name"
  pageSize={10}
/>`,
    controls: [
      {
        type: "boolean",
        key: "isLoading",
        label: "isLoading",
        defaultValue: false,
      },
      {
        type: "boolean",
        key: "searchable",
        label: "Buscador (searchKey)",
        defaultValue: true,
      },
      {
        type: "select",
        key: "pageSize",
        label: "pageSize",
        options: ["2", "4", "6"],
        defaultValue: "4",
      },
    ],
    props: [
      {
        name: "data",
        type: "TData[]",
        required: true,
        description: "Array de registros tipados a renderizar.",
      },
      {
        name: "columns",
        type: "ColumnDef<TData>[]",
        required: true,
        description:
          "Definición de cabeceras, claves de acceso, ordenación y celdas custom.",
      },
      {
        name: "searchKey",
        type: "keyof TData",
        description: "Propiedad sobre la que filtra el buscador integrado.",
      },
      {
        name: "pageSize",
        type: "number",
        defaultValue: "10",
        description: "Cantidad máxima de filas visibles por página.",
      },
      {
        name: "isLoading",
        type: "boolean",
        defaultValue: "false",
        description:
          "Renderiza filas esqueleto animadas durante la carga de datos.",
      },
      {
        name: "onRowClick",
        type: "(row: TData) => void",
        description: "Callback ejecutado al pulsar sobre una fila.",
      },
    ],
  },
  {
    slug: "dashboard-shell",
    name: "DashboardShell",
    level: "template",
    description:
      "Esqueleto estructural completo que orquesta Sidebar, barra superior sticky con SidebarTrigger y contenedor principal fluido.",
    installCommand:
      "npx shadcn@latest add http://localhost:3000/r/dashboard-shell.json",
    usageCode: `<DashboardShell
  sidebar={<AppSidebar />}
  topbar={<TopbarActions />}
>
  <YourPageContent />
</DashboardShell>`,
    controls: [
      {
        type: "boolean",
        key: "defaultCollapsed",
        label: "defaultCollapsed",
        defaultValue: false,
      },
    ],
    props: [
      {
        name: "sidebar",
        type: "React.ReactNode",
        required: true,
        description:
          "Instancia del organismo Sidebar que ocupa el lateral izquierdo.",
      },
      {
        name: "topbar",
        type: "React.ReactNode",
        description:
          "Contenido derecho de la cabecera sticky junto al SidebarTrigger.",
      },
      {
        name: "defaultCollapsed",
        type: "boolean",
        defaultValue: "false",
        description: "Estado inicial del Sidebar en vistas de escritorio.",
      },
    ],
  },
];
