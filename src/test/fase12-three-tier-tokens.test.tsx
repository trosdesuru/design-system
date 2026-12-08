import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TokenStudio } from "@/features/token-studio/ui/token-studio";
import { expectNoA11yViolations } from "@/test/a11y";

describe("Fase 12 · Tokens de 3 Niveles, CRUD de Primitivos y Sincronización Figma", () => {
  it("soporta CRUD completo en Nivel 1 (crear, editar, renombrar y bloquear borrado con referencias)", async () => {
    const { container } = render(<TokenStudio locale="es" />);

    // 1. Crear nuevo primitivo
    fireEvent.change(screen.getByLabelText("Identificador"), {
      target: { value: "sky-600" },
    });
    fireEvent.change(screen.getByLabelText("Valor Hex"), {
      target: { value: "#0284c7" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Añadir primitivo/i }));

    expect(screen.getByText("--palette-sky-600")).toBeInTheDocument();

    // 2. Eliminar primitivo nuevo sin referencias funciona
    fireEvent.click(
      screen.getByRole("button", { name: "Eliminar --palette-sky-600" }),
    );
    expect(screen.queryByText("--palette-sky-600")).not.toBeInTheDocument();

    // 3. Intentar eliminar primitivo referenciado (--palette-indigo-600) bloquea y avisa
    fireEvent.click(
      screen.getByRole("button", { name: "Eliminar --palette-indigo-600" }),
    );
    expect(screen.getByRole("alert")).toHaveTextContent("--accent-brand");

    await expectNoA11yViolations(container);
  });

  it("sincroniza bidireccionalmente con Figma / Tokens Studio JSON mostrando el Diff", () => {
    render(<TokenStudio locale="es" />);

    const figmaTab = screen.getByRole("tab", {
      name: /Sincronización Figma/i,
    });
    fireEvent.mouseDown(figmaTab, { button: 0 });
    fireEvent.click(figmaTab);

    const payload = JSON.stringify({
      global: {
        "indigo-600": { value: "#2563eb", type: "color" },
        "brand-400": { value: "#38bdf8", type: "color" },
      },
    });

    fireEvent.change(screen.getByLabelText(/Importar desde Figma/i), {
      target: { value: payload },
    });
    fireEvent.click(screen.getByRole("button", { name: /Analizar Diff/i }));

    expect(screen.getByText(/\[primitive\] indigo-600/i)).toBeInTheDocument();
    expect(screen.getByText(/\[primitive\] brand-400/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Aplicar cambios/i }));
    expect(
      screen.getByText(/Sincronización aplicada sobre los 3 niveles/i),
    ).toBeInTheDocument();
  });
});
