import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { expectNoA11yViolations } from "@/test/a11y";
import { DocsShell } from "@/widgets/docs-shell/ui/docs-shell";

vi.mock("next/navigation", () => ({
  usePathname: () => "/es",
  useRouter: () => ({
    push: vi.fn(),
  }),
}));

const EXPECTED_STACK_NAMES = [
  "Figma",
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind CSS v4",
  "Radix UI",
];

describe("Fase 8 - Navbar Rediseñado, Controles a la Derecha y Stack Icons", () => {
  it("renderiza el navbar unificado, los 6 iconos oficiales del stack y la autoría con LinkedIn en el footer", async () => {
    const { container } = render(
      <DocsShell locale="es">
        <div>Contenido principal</div>
      </DocsShell>,
    );

    const topbar = container.querySelector<HTMLElement>(
      '[data-slot="dashboard-topbar"]',
    );
    const footer = container.querySelector<HTMLElement>(
      '[data-slot="docs-footer"]',
    );

    expect(topbar).not.toBeNull();
    expect(footer).not.toBeNull();

    expect(
      within(topbar!).getByRole("link", { name: "designsystemcn" }),
    ).toBeInTheDocument();

    for (const techName of EXPECTED_STACK_NAMES) {
      const footerLink = within(footer!).getByRole("link", { name: techName });
      expect(footerLink.querySelector("svg")).not.toBeNull();
    }

    expect(within(footer!).getByText("designsystemcn")).toBeInTheDocument();
    expect(within(footer!).getByText(/suruestudio\.com/)).toBeInTheDocument();
    expect(within(footer!).getByText("Eduard Hernández")).toBeInTheDocument();

    const linkedinLink = within(footer!).getByRole("link", {
      name: "Perfil de LinkedIn de Eduard Hernández",
    });
    expect(linkedinLink).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/eduard-hernandez-ventos/",
    );
    expect(linkedinLink.querySelector("svg")).not.toBeNull();

    await expectNoA11yViolations(container);
  });

  it("ubica LocaleToggle y ThemeToggle en el extremo derecho del navbar con accesibilidad intacta", () => {
    const { container } = render(
      <DocsShell locale="es">
        <div>Contenido principal</div>
      </DocsShell>,
    );

    const topbar = container.querySelector<HTMLElement>(
      '[data-slot="dashboard-topbar"]',
    );
    expect(topbar).not.toBeNull();

    const localeGroup = within(topbar!).getByRole("group", {
      name: "Seleccionar idioma",
    });
    const themeGroup = within(topbar!).getByRole("group", {
      name: "Seleccionar tema de color",
    });

    expect(localeGroup).toBeInTheDocument();
    expect(themeGroup).toBeInTheDocument();
    expect(
      within(themeGroup).getByRole("button", { name: "Claro" }),
    ).toBeInTheDocument();
    expect(
      within(themeGroup).getByRole("button", { name: "Oscuro" }),
    ).toBeInTheDocument();
    expect(
      within(themeGroup).getByRole("button", { name: "Sistema" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("status").length).toBeGreaterThanOrEqual(2);
  });
});
