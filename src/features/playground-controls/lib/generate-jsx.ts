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
    case "card":
      return `<Card>\n  <CardHeader>\n    <CardTitle>${String(values.title || "Nueva integración")}</CardTitle>\n  </CardHeader>\n  <CardContent>...</CardContent>\n</Card>`;
    case "stat-card":
      return `<StatCard title="${String(values.title || "Ingresos recurrentes")}" value="${String(values.value || "24.580 €")}" trend={{ value: "+12.5%", direction: "${String(values.direction ?? "up")}" }} />`;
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
    case "empty-state":
      return `<EmptyState${values.bordered ? " bordered" : ""} title="${String(values.title || "No hay registros disponibles")}" />`;
    case "sidebar":
      return `<SidebarProvider defaultCollapsed={${Boolean(values.defaultCollapsed)}}>\n  <Sidebar>...</Sidebar>\n</SidebarProvider>`;
    case "data-table":
      return `<DataTable data={rows} columns={columns} getRowId={(row) => row.id} pageSize={${Number(values.pageSize || 4)}}${values.isLoading ? " isLoading" : ""} />`;
    case "dashboard-shell":
      return `<DashboardShell defaultCollapsed={${Boolean(values.defaultCollapsed)}} sidebar={<Sidebar />} topbar={<SidebarTrigger />}>\n  {children}\n</DashboardShell>`;
    default:
      return `<${slug} />`;
  }
}
