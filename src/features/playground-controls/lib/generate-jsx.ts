import type { PreviewValues } from "@/entities/component";

type JsxGenerator = (values: PreviewValues) => string;

function generateButton(values: PreviewValues): string {
  const attrs = [
    `variant="${String(values.variant ?? "primary")}"`,
    `size="${String(values.size ?? "md")}"`,
    values.isLoading ? "isLoading" : "",
    values.disabled ? "disabled" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `<Button ${attrs}>${String(values.label || "Guardar cambios")}</Button>`;
}

function generateInput(values: PreviewValues): string {
  const attrs = [
    `placeholder="${String(values.placeholder || "Escribe aquí...")}"`,
    values.invalid ? 'aria-invalid="true"' : "",
    values.disabled ? "disabled" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `<Input ${attrs} />`;
}

function generateCard(values: PreviewValues): string {
  const badgeLine = values.showBadge
    ? '\n    <Badge variant="success">Listo</Badge>'
    : "";
  const footerBlock = values.showFooter
    ? "\n  <CardFooter>\n    <Button>Guardar</Button>\n  </CardFooter>"
    : "";
  return `<Card>\n  <CardHeader>\n    <CardTitle>${String(values.title || "Nueva integración")}</CardTitle>${badgeLine}\n  </CardHeader>\n  <CardContent>...</CardContent>${footerBlock}\n</Card>`;
}

function generateStatCard(values: PreviewValues): string {
  const attrs = [
    `title="${String(values.title || "Ingresos recurrentes")}"`,
    `value="${String(values.value || "24.580 €")}"`,
    values.showIcon ? "icon={<IconCurrencyEuro />}" : "",
    `trend={{ value: "+12.5%", direction: "${String(values.direction ?? "up")}" }}`,
  ]
    .filter(Boolean)
    .join(" ");
  return `<StatCard ${attrs} />`;
}

function generateFormField(values: PreviewValues): string {
  const attrs = [
    `label="${String(values.label || "Nombre del proyecto")}"`,
    values.required ? "required" : "",
    values.disabled ? "disabled" : "",
    values.hasError ? 'error="Campo obligatorio"' : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `<FormField ${attrs} />`;
}

function generateEmptyState(values: PreviewValues): string {
  const attrs = [
    values.bordered ? "bordered" : "bordered={false}",
    values.showIcon ? "icon={<IconFolderOff />}" : "",
    `title="${String(values.title || "No hay registros disponibles")}"`,
    values.showAction
      ? 'action={<Button size="sm">Crear primer registro</Button>}'
      : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `<EmptyState ${attrs} />`;
}

function generateDataTable(values: PreviewValues): string {
  const attrs = [
    "data={rows}",
    "columns={columns}",
    "getRowId={(row) => row.id}",
    values.searchable ? 'searchKey="unit"' : "",
    `pageSize={${Number(values.pageSize || 4)}}`,
    values.isLoading ? "isLoading" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `<DataTable ${attrs} />`;
}

function generateSelect(values: PreviewValues): string {
  const attrs = [values.disabled ? "disabled" : ""]
    .filter(Boolean)
    .join(" ");
  const selectAttrs = attrs ? ` ${attrs}` : "";
  const triggerAttrs = values.invalid ? " aria-invalid={true}" : "";
  return `<Select${selectAttrs}>\n  <SelectTrigger${triggerAttrs}><SelectValue placeholder="Selecciona..." /></SelectTrigger>\n  <SelectContent>\n    <SelectItem value="l1">Línea 1</SelectItem>\n  </SelectContent>\n</Select>`;
}

const JSX_GENERATORS: Record<string, JsxGenerator> = {
  button: generateButton,
  badge: (values) =>
    `<Badge variant="${String(values.variant ?? "neutral")}">${String(values.label || "En servicio")}</Badge>`,
  input: generateInput,
  label: (values) =>
    `<Label htmlFor="campo">${String(values.text || "Correo electrónico")}</Label>`,
  separator: (values) =>
    `<Separator orientation="${String(values.orientation ?? "horizontal")}" />`,
  card: generateCard,
  "stat-card": generateStatCard,
  "form-field": generateFormField,
  "empty-state": generateEmptyState,
  sidebar: (values) =>
    `<SidebarProvider defaultCollapsed={${Boolean(values.defaultCollapsed)}}>\n  <Sidebar>...</Sidebar>\n</SidebarProvider>`,
  "data-table": generateDataTable,
  "dashboard-shell": (values) =>
    `<DashboardShell defaultCollapsed={${Boolean(values.defaultCollapsed)}} sidebar={<Sidebar />} topbar={<span>Centro de control</span>}>\n  {children}\n</DashboardShell>`,
  dialog: (values) =>
    `<Dialog>\n  <DialogTrigger asChild><Button>Abrir diálogo</Button></DialogTrigger>\n  <DialogContent>\n    <DialogHeader>\n      <DialogTitle>${String(values.title ?? "Confirmar asignación")}</DialogTitle>\n      <DialogDescription>${String(values.description ?? "")}</DialogDescription>\n    </DialogHeader>\n  </DialogContent>\n</Dialog>`,
  select: generateSelect,
  popover: (values) =>
    `<Popover>\n  <PopoverTrigger asChild><Button variant="outline">Configurar</Button></PopoverTrigger>\n  <PopoverContent align="${String(values.align ?? "center")}">Contenido flotante</PopoverContent>\n</Popover>`,
  tabs: (values) =>
    `<Tabs defaultValue="${String(values.defaultValue ?? "resumen")}">\n  <TabsList>\n    <TabsTrigger value="resumen">Resumen</TabsTrigger>\n    <TabsTrigger value="telemetria">Telemetría</TabsTrigger>\n  </TabsList>\n  <TabsContent value="resumen">Panel resumen</TabsContent>\n</Tabs>`,
};

export function generateLiveJsxSnippet(
  slug: string,
  values: PreviewValues,
): string {
  return JSX_GENERATORS[slug]?.(values) ?? `<${slug} />`;
}
