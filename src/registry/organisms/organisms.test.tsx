import * as React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { expectNoA11yViolations } from "@/test/a11y";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./sidebar/sidebar";
import { DataTable, type ColumnDef } from "./data-table/data-table";

interface DriverRow {
  id: string;
  name: string;
  line: string;
  trips: number;
}

const SAMPLE_ROWS: DriverRow[] = [
  { id: "d-1", name: "Clara Vidal", line: "L14", trips: 12 },
  { id: "d-2", name: "Marc Soler", line: "H6", trips: 8 },
  { id: "d-3", name: "Anna Puig", line: "V15", trips: 19 },
];

const COLUMNS: ColumnDef<DriverRow>[] = [
  { id: "name", header: "Conductor", accessorKey: "name", sortable: true },
  { id: "line", header: "Linea", accessorKey: "line" },
  {
    id: "trips",
    header: "Viajes",
    accessorKey: "trips",
    sortable: true,
    align: "right",
  },
];

describe("Organisms - Sidebar y DataTable", () => {
  it("Sidebar mantiene nombres accesibles al colapsar y marca aria-current en el item activo", async () => {
    const { container } = render(
      <SidebarProvider defaultCollapsed>
        <Sidebar>
          <SidebarContent>
            <SidebarGroup>
              <SidebarItem active>Panel</SidebarItem>
              <SidebarItem>Rutas</SidebarItem>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
      </SidebarProvider>,
    );

    const activeBtn = screen.getByRole("button", { name: "Panel" });
    expect(activeBtn).toHaveAttribute("aria-current", "page");
    expect(activeBtn).toHaveAttribute("title", "Panel");
    await expectNoA11yViolations(container);
  });

  it("DataTable filtra, ordena y pagina con identidad estable", async () => {
    const user = userEvent.setup();

    const { container } = render(
      <DataTable
        data={SAMPLE_ROWS}
        columns={COLUMNS}
        getRowId={(row) => row.id}
        searchKey="name"
        searchPlaceholder="Buscar conductor..."
        pageSize={2}
      />,
    );

    expect(screen.getByText("Clara Vidal")).toBeInTheDocument();
    expect(screen.queryByText("Anna Puig")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Página siguiente" }));
    expect(screen.getByText("Anna Puig")).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText("Buscar conductor...");
    await user.type(searchInput, "Marc");
    expect(screen.getByText("Marc Soler")).toBeInTheDocument();
    expect(screen.queryByText("Anna Puig")).not.toBeInTheDocument();

    await user.clear(searchInput);

    await user.click(screen.getByRole("button", { name: "Viajes" }));
    const firstRowCells = screen.getAllByRole("cell");
    expect(firstRowCells[0]).toHaveTextContent("Marc Soler");

    await expectNoA11yViolations(container);
  });

  it("DataTable renderiza estados isLoading y emptyMessage", async () => {
    const { rerender, container } = render(
      <DataTable
        data={[]}
        columns={COLUMNS}
        isLoading
        emptyMessage="Sin registros"
      />,
    );

    expect(screen.queryByText("Sin registros")).not.toBeInTheDocument();

    rerender(
      <DataTable
        data={[]}
        columns={COLUMNS}
        isLoading={false}
        emptyMessage="Sin registros"
      />,
    );
    expect(screen.getByText("Sin registros")).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });
});
