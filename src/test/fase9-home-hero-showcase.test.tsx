import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { expectNoA11yViolations } from "@/test/a11y";
import { HomeView } from "@/views/home/ui/home-view";

describe("Fase 9 - HomeView Rediseñada y Vitrina Interactiva en Vivo", () => {
  it("renderiza el hero, accesos principales y vitrina interactiva en ES y EN sin violaciones WCAG", async () => {
    const { container, rerender } = render(<HomeView locale="es" />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Construye sistemas de diseño escalables gobernados por tokens semánticos/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Vista previa interactiva de componentes",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Explorar componentes" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Explorar Design Tokens" }),
    ).toBeInTheDocument();

    await expectNoA11yViolations(container);

    rerender(<HomeView locale="en" />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Build scalable design systems governed by semantic tokens/i,
      }),
    ).toBeInTheDocument();

    await expectNoA11yViolations(container);
  });

  it("permite interactuar en vivo con Select, Tabs, Input, Button y Dialog dentro del HeroShowcase", async () => {
    const user = userEvent.setup();
    const { container } = render(<HomeView locale="es" />);

    const showcase = container.querySelector<HTMLElement>(
      '[data-slot="hero-showcase"]',
    );
    expect(showcase).not.toBeNull();

    // 1. Cambiar entorno con Select
    const envTrigger = within(showcase!).getByRole("combobox", {
      name: "Entorno de despliegue",
    });
    await user.click(envTrigger);
    const stagingOption = await screen.findByRole("option", {
      name: /Staging - Buswagen Multimarca/i,
    });
    await user.click(stagingOption);
    expect(within(showcase!).getByText("24 ms")).toBeInTheDocument();

    // 2. Cambiar pestaña en Tabs y editar Input
    const controlsTab = within(showcase!).getByRole("tab", {
      name: "Controles y Modal",
    });
    await user.click(controlsTab);

    const releaseInput = within(showcase!).getByRole("textbox", {
      name: "Identificador de versión",
    });
    await user.clear(releaseInput);
    await user.type(releaseInput, "v2.0.0-rc1");
    expect(releaseInput).toHaveValue("v2.0.0-rc1");

    // 3. Abrir Dialog desde Button y confirmar acción
    const inspectBtn = within(showcase!).getByRole("button", {
      name: "Inspeccionar componente",
    });
    await user.click(inspectBtn);

    const dialog = await screen.findByRole("dialog");
    expect(
      within(dialog).getByText("Artefacto verificado por contrato de esquema"),
    ).toBeInTheDocument();
    expect(within(dialog).getByText("v2.0.0-rc1")).toBeInTheDocument();

    await expectNoA11yViolations(document.body);

    const confirmBtn = within(dialog).getByRole("button", {
      name: "Confirmar despliegue",
    });
    await user.click(confirmBtn);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
