import * as React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { expectNoA11yViolations } from "@/test/a11y";
import { ErrorBoundary } from "@/shared/ui/error-boundary";
import {
  subscribeTelemetry,
  type TelemetryEvent,
} from "@/shared/lib/telemetry";
import { CopyButton } from "@/features/copy-snippet/ui/copy-button";
import { ThemeToggle } from "@/features/theme-switcher/ui/theme-toggle";
import { ComponentPlayground } from "@/widgets/component-playground/ui/component-playground";

function RecoveryHarness() {
  const [shouldThrow, setShouldThrow] = React.useState(true);

  return (
    <div>
      <h1>Cabecera externa intacta</h1>
      <ErrorBoundary
        boundaryName="TestPlayground"
        onReset={() => setShouldThrow(false)}
      >
        <BrokenPreview shouldThrow={shouldThrow} />
      </ErrorBoundary>
    </div>
  );
}

function BrokenPreview({ shouldThrow }: Readonly<{ shouldThrow: boolean }>) {
  if (shouldThrow) {
    throw new Error("Fallo simulado en componente hijo");
  }
  return <p>Componente operativo</p>;
}

describe("Fase 3 - Resiliencia, Telemetría y Regiones aria-live", () => {
  it("ErrorBoundary aísla excepciones, emite telemetría y permite recuperarse", async () => {
    const user = userEvent.setup();
    const events: TelemetryEvent[] = [];
    const unsubscribe = subscribeTelemetry((event) => events.push(event));
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const { container } = render(<RecoveryHarness />);

    expect(
      screen.getByRole("heading", { name: "Cabecera externa intacta" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Fallo simulado en componente hijo",
    );

    const errorEvent = events.find(
      (e) => e.level === "error" && e.component === "TestPlayground",
    );
    expect(errorEvent).toBeDefined();
    expect(errorEvent?.correlationId).toMatch(/^eb-/);

    await expectNoA11yViolations(container);

    await user.click(screen.getByRole("button", { name: "Reintentar" }));

    expect(screen.getByText("Componente operativo")).toBeInTheDocument();

    unsubscribe();
    consoleErrorSpy.mockRestore();
  });

  it("CopyButton anuncia éxito/error en aria-live y captura fallos de portapapeles", async () => {
    const user = userEvent.setup();
    const events: TelemetryEvent[] = [];
    const unsubscribe = subscribeTelemetry((event) => events.push(event));
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const writeTextMock = vi
      .fn()
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error("Permiso denegado"));

    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: writeTextMock },
    });

    render(<CopyButton value="npx shadcn@latest add button" />);

    const button = screen.getByRole("button", { name: "Copiar código" });
    const liveStatus = screen.getByRole("status");

    await user.click(button);
    expect(liveStatus).toHaveTextContent("Código copiado al portapapeles");

    await user.click(button);
    expect(liveStatus).toHaveTextContent(
      "No se pudo copiar el código al portapapeles",
    );
    expect(
      events.some((e) => e.level === "error" && e.component === "CopyButton"),
    ).toBe(true);

    unsubscribe();
    consoleErrorSpy.mockRestore();
  });

  it("ThemeToggle anuncia el cambio de tema en aria-live y registra fallos de storage", async () => {
    const user = userEvent.setup();
    const events: TelemetryEvent[] = [];
    const unsubscribe = subscribeTelemetry((event) => events.push(event));
    const consoleWarnSpy = vi
      .spyOn(console, "warn")
      .mockImplementation(() => {});

    const setItemSpy = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementationOnce(() => {
        throw new Error("QuotaExceededError");
      });

    render(<ThemeToggle />);

    const darkButton = screen.getByRole("button", { name: "Oscuro" });
    await user.click(darkButton);

    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(screen.getByRole("status")).toHaveTextContent(
      "Tema de color cambiado a Oscuro",
    );
    expect(
      events.some((e) => e.level === "warn" && e.component === "ThemeToggle"),
    ).toBe(true);

    setItemSpy.mockRestore();
    unsubscribe();
    consoleWarnSpy.mockRestore();
  });

  it("ComponentPlayground emite telemetría warn cuando falta un renderizador", () => {
    const events: TelemetryEvent[] = [];
    const unsubscribe = subscribeTelemetry((event) => events.push(event));
    const consoleWarnSpy = vi
      .spyOn(console, "warn")
      .mockImplementation(() => {});

    render(<ComponentPlayground slug="componente-inexistente" controls={[]} />);

    expect(
      screen.getByText(
        "La vista previa interactiva no está disponible para este componente.",
      ),
    ).toBeInTheDocument();
    expect(
      events.some(
        (e) =>
          e.level === "warn" &&
          e.component === "ComponentPlayground" &&
          e.metadata?.slug === "componente-inexistente",
      ),
    ).toBe(true);

    unsubscribe();
    consoleWarnSpy.mockRestore();
  });
});
