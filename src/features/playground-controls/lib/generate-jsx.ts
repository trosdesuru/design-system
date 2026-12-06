import type { PreviewValues } from "@/entities/component";

export function generateLiveJsxSnippet(
  slug: string,
  values: PreviewValues,
): string {
  switch (slug) {
    case "button": {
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
    case "badge":
      return `<Badge variant="${String(values.variant ?? "neutral")}">${String(values.label || "En servicio")}</Badge>`;
    case "input": {
      const attrs = [
        `placeholder="${String(values.placeholder || "Escribe aquí...")}"`,
        values.invalid ? 'aria-invalid="true"' : "",
        values.disabled ? "disabled" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `<Input ${attrs} />`;
    }
    case "label":
      return `<Label htmlFor="campo">${String(values.text || "Correo electrónico")}</Label>`;
    case "separator":
      return `<Separator orientation="${String(values.orientation ?? "horizontal")}" />`;
    case "card": {
      const badgeLine = values.showBadge
        ? '\n    <Badge variant="success">Listo</Badge>'
        : "";
      const footerBlock = values.showFooter
        ? "\n  <CardFooter>\n    <Button>Guardar</Button>\n  </CardFooter>"
        : "";
      return `<Card>\n  <CardHeader>\n    <CardTitle>${String(values.title || "Nueva integración")}</CardTitle>${badgeLine}\n  </CardHeader>\n  <CardContent>...</CardContent>${footerBlock}\n</Card>`;
    }
    case "stat-card": {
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
    case "form-field": {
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
    case "empty-state": {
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
    case "sidebar":
      return `<SidebarProvider defaultCollapsed={${Boolean(values.defaultCollapsed)}}>\n  <Sidebar>...</Sidebar>\n</SidebarProvider>`;
    case "data-table": {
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
    case "dashboard-shell":
      return `<DashboardShell defaultCollapsed={${Boolean(values.defaultCollapsed)}} sidebar={<Sidebar />} topbar={<span>Centro de control</span>}>\n  {children}\n</DashboardShell>`;

    case "dialog":
      return `<Dialog>\n  <DialogTrigger asChild><Button>Abrir diálogo</Button></DialogTrigger>\n  <DialogContent>\n    <DialogHeader>\n      <DialogTitle>${String(values.title ?? "Confirmar asignación")}</DialogTitle>\n      <DialogDescription>${String(values.description ?? "")}</DialogDescription>\n    </DialogHeader>\n  </DialogContent>\n</Dialog>`;

    case "select": {
      const attrs = [values.disabled ? "disabled" : ""]
        .filter(Boolean)
        .join(" ");
      const triggerAttrs = values.invalid ? " aria-invalid={true}" : "";
      return `<Select${attrs ? ` ${attrs}` : ""}>\n  <SelectTrigger${triggerAttrs}><SelectValue placeholder="Selecciona..." /></SelectTrigger>\n  <SelectContent>\n    <SelectItem value="l1">Línea 1</SelectItem>\n  </SelectContent>\n</Select>`;
    }

    case "popover":
      return `<Popover>\n  <PopoverTrigger asChild><Button variant="outline">Configurar</Button></PopoverTrigger>\n  <PopoverContent align="${String(values.align ?? "center")}">Contenido flotante</PopoverContent>\n</Popover>`;

    case "tabs":
      return `<Tabs defaultValue="${String(values.defaultValue ?? "resumen")}">\n  <TabsList>\n    <TabsTrigger value="resumen">Resumen</TabsTrigger>\n    <TabsTrigger value="telemetria">Telemetría</TabsTrigger>\n  </TabsList>\n  <TabsContent value="resumen">Panel resumen</TabsContent>\n</Tabs>`;
    default:
      return `<${slug} />`;
  }
}
