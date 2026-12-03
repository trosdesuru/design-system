import * as React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { expectNoA11yViolations } from "@/test/a11y";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarItem,
} from "@/registry/organisms/sidebar/sidebar";
import { DashboardShell } from "./dashboard-shell/dashboard-shell";

describe("Templates - DashboardShell", () => {
  it("renderiza sidebar, topbar y region main accesible", async () => {
    const { container } = render(
      <DashboardShell
        sidebar={
          <Sidebar>
            <SidebarHeader>
              <span>Buswagen</span>
            </SidebarHeader>
            <SidebarContent>
              <SidebarItem active>Servicios</SidebarItem>
            </SidebarContent>
          </Sidebar>
        }
        topbar={<span>Cabecera operativa</span>}
      >
        <h1>Contenido principal</h1>
      </DashboardShell>,
    );

    expect(screen.getByRole("main")).toContainElement(
      screen.getByRole("heading", { name: "Contenido principal" }),
    );
    expect(screen.getByText("Cabecera operativa")).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });
});
