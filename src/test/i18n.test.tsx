import * as React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { expectNoA11yViolations } from "@/test/a11y";
import {
  getDictionary,
  localizePath,
  resolveLocaleFromHeader,
  switchLocaleInPathname,
} from "@/shared/i18n";
import {
  DataTable,
  type ColumnDef,
} from "@/registry/organisms/data-table/data-table";
import {
  Sidebar,
  SidebarContent,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/registry/organisms/sidebar/sidebar";
import { HomeView } from "@/views/home/ui/home-view";
import { TokensView } from "@/views/tokens/ui/tokens-view";

interface SampleRow {
  id: string;
  name: string;
}

const COLUMNS: ColumnDef<SampleRow>[] = [
  { id: "name", header: "Name", accessorKey: "name" },
];

describe("Fase 4 - Internacionalización (i18n) y Props labels", () => {
  it("los diccionarios es.json y en.json mantienen paridad estructural exacta", () => {
    const es = getDictionary("es");
    const en = getDictionary("en");

    expect(Object.keys(en)).toEqual(Object.keys(es));
    expect(Object.keys(en.catalogDescriptions)).toEqual(
      Object.keys(es.catalogDescriptions),
    );
    expect(Object.keys(en.tokens.semanticUsage)).toEqual(
      Object.keys(es.tokens.semanticUsage),
    );
    expect(Object.keys(en.tokens.geometryDescription)).toEqual(
      Object.keys(es.tokens.geometryDescription),
    );
  });

  it("helpers de ruta resuelven y conmutan locales correctamente", () => {
    expect(resolveLocaleFromHeader("en-US,en;q=0.9,es;q=0.8")).toBe("en");
    expect(resolveLocaleFromHeader("ca-ES,es;q=0.9")).toBe("es");
    expect(resolveLocaleFromHeader(null)).toBe("es");

    expect(localizePath("en", "/")).toBe("/en");
    expect(localizePath("en", "/tokens")).toBe("/en/tokens");
    expect(switchLocaleInPathname("/es/components/button", "en")).toBe(
      "/en/components/button",
    );
  });

  it("DataTable y Sidebar aplican props labels en inglés sin violaciones WCAG", async () => {
    const en = getDictionary("en");

    const { container } = render(
      <SidebarProvider labels={en.shell.sidebarLabels}>
        <SidebarTrigger />
        <Sidebar>
          <SidebarContent>
            <SidebarItem active>Overview</SidebarItem>
          </SidebarContent>
        </Sidebar>
        <DataTable
          data={[{ id: "1", name: "Unit 101" }]}
          columns={COLUMNS}
          searchKey="name"
          labels={en.dataTable}
        />
      </SidebarProvider>,
    );

    expect(
      screen.getByRole("button", { name: "Open sidebar menu" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Collapse sidebar" }),
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Search records..."),
    ).toBeInTheDocument();
    expect(screen.getByText(/Showing/)).toHaveTextContent(
      "Showing 1 of 1 records",
    );
    expect(screen.getByText("Page 1 of 1")).toBeInTheDocument();

    await expectNoA11yViolations(container);
  });

  it("HomeView y TokensView renderizan completamente en inglés", () => {
    const { unmount } = render(<HomeView locale="en" />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Build scalable design systems governed by semantic tokens.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Interactive Component Preview",
      }),
    ).toBeInTheDocument();
    unmount();

    render(<TokensView locale="en" />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Design Tokens",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Microfrontend Governance and Multi-Brand Theming",
      }),
    ).toBeInTheDocument();
  });
});
