import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { DataTable } from "@/registry/organisms/data-table/data-table";
import {
  Sidebar,
  SidebarContent,
  SidebarItem,
  SidebarProvider,
} from "@/registry/organisms/sidebar/sidebar";
import { getDictionary } from "@/shared/i18n";
import { HomeView } from "@/views/home/ui/home-view";
import { TokensView } from "@/views/tokens/ui/tokens-view";
import { ComponentPlayground } from "@/widgets/component-playground/ui/component-playground";
import { DocsShell } from "@/widgets/docs-shell/ui/docs-shell";
import { PropsTable } from "@/widgets/props-table/ui/props-table";

vi.mock("next/navigation", () => ({
  usePathname: () => "/es",
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
}));

describe("Fase 11 · Auditoría Responsive (375px / 768px / 1280px+)", () => {
  it("blinda HomeView y HeroShowcase contra desbordamientos horizontales en móvil y tablet", () => {
    const { container } = render(<HomeView locale="es" />);

    const showcase = container.querySelector('[data-slot="hero-showcase"]');
    expect(showcase).not.toBeNull();
    expect(showcase?.className).toContain("min-w-0");
    expect(showcase?.className).toContain("overflow-hidden");

    const preBlock = container.querySelector("pre");
    expect(preBlock).not.toBeNull();
    expect(preBlock?.className).toContain("overflow-x-auto");
    expect(preBlock?.className).toContain("max-w-full");

    const statsList = container.querySelector("dl");
    expect(statsList?.className).toContain("grid-cols-1");
    expect(statsList?.className).toContain("sm:grid-cols-3");
  });

  it("compacta el Topbar de DocsShell en móvil (<640px) y mantiene el footer accesible", () => {
    const dictEs = getDictionary("es");
    const { container } = render(
      <DocsShell locale="es">
        <p>Contenido de prueba responsive</p>
      </DocsShell>,
    );

    const topbarNav = screen.getByRole("navigation", {
      name: dictEs.shell.navFundamentals,
    });
    expect(topbarNav.className).toContain("hidden");
    expect(topbarNav.className).toContain("lg:flex");

    const footer = container.querySelector('[data-slot="docs-footer"]');
    expect(footer).not.toBeNull();
    expect(footer?.className).toContain("min-w-0");
  });

  it("blinda TokensView, ComponentPlayground y PropsTable en 375px, 768px y 1280px+", () => {
    const { container: tokensContainer } = render(<TokensView locale="es" />);
    const cssSnippetPre = tokensContainer.querySelector("pre");
    expect(cssSnippetPre?.className).toContain("max-w-full");
    expect(cssSnippetPre?.className).toContain("overflow-x-auto");

    const { container: playgroundContainer } = render(
      <ComponentPlayground slug="button" controls={[]} locale="es" />,
    );
    const playground = playgroundContainer.querySelector(
      '[data-slot="component-playground"]',
    );
    expect(playground?.className).toContain("w-full");
    expect(playground?.className).toContain("min-w-0");

    const { container: tableContainer } = render(
      <PropsTable
        locale="es"
        propsList={[
          {
            name: "variant",
            type: '"primary" | "secondary"',
            defaultValue: '"primary"',
            description: "Variante visual del componente",
          },
        ]}
      />,
    );
    const wrapper = tableContainer.querySelector('[data-slot="props-table"]');
    const table = tableContainer.querySelector("table");
    expect(wrapper?.className).toContain("min-w-0");
    expect(table?.className).toContain("min-w-[36rem]");
  });

  it("blinda Sidebar y DataTable modularizados para viewports estrechos (375px)", () => {
    const { container: sidebarContainer } = render(
      <SidebarProvider>
        <Sidebar>
          <SidebarContent>
            <SidebarItem active>Inicio</SidebarItem>
          </SidebarContent>
        </Sidebar>
      </SidebarProvider>,
    );
    const aside = sidebarContainer.querySelector('[data-slot="sidebar"]');
    expect(aside?.className).toContain("max-w-[calc(100vw-3rem)]");

    const { container: tableContainer } = render(
      <DataTable
        data={[{ id: "1", name: "Button" }]}
        columns={[{ id: "name", header: "Nombre", accessorKey: "name" }]}
      />,
    );
    const dataTableRoot = tableContainer.querySelector(
      '[data-slot="data-table"]',
    );
    const dataTableFooter = tableContainer.querySelector(
      '[data-slot="data-table-footer"]',
    );
    expect(dataTableRoot?.className).toContain("min-w-0");
    expect(dataTableFooter?.className).toContain("flex-col");
    expect(dataTableFooter?.className).toContain("sm:flex-row");
  });
});