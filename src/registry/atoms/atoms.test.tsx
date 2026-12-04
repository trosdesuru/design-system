import * as React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { expectNoA11yViolations } from "@/test/a11y";
import { Button } from "./button/button";
import { Badge } from "./badge/badge";
import { Input } from "./input/input";
import { Label } from "./label/label";
import { Separator } from "./separator/separator";

describe("Atoms - Comportamiento y WCAG", () => {
  it("Button ejecuta onClick y bloquea interaccion cuando isLoading es true", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    const { rerender, container } = render(
      <Button onClick={handleClick}>Guardar</Button>,
    );

    const btn = screen.getByRole("button", { name: "Guardar" });
    await user.click(btn);
    expect(handleClick).toHaveBeenCalledTimes(1);
    await expectNoA11yViolations(container);

    rerender(
      <Button isLoading onClick={handleClick}>
        Guardar
      </Button>,
    );
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute("aria-busy", "true");
    expect(btn.querySelector("svg")).not.toBeNull();
    await user.click(btn);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("Badge renderiza variantes semanticas sin violaciones WCAG", async () => {
    const { container } = render(
      <div>
        <Badge variant="neutral">Borrador</Badge>
        <Badge variant="success">Activo</Badge>
        <Badge variant="warning">Pendiente</Badge>
        <Badge variant="danger">Error</Badge>
      </div>,
    );

    expect(screen.getByText("Activo")).toHaveAttribute("data-slot", "badge");
    await expectNoA11yViolations(container);
  });

  it("Input y Label mantienen asociacion accesible y reflejan aria-invalid", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <div>
        <Label htmlFor="email-input">Correo electronico</Label>
        <Input id="email-input" aria-invalid="true" />
      </div>,
    );

    const input = screen.getByLabelText("Correo electronico");
    expect(input).toHaveAttribute("aria-invalid", "true");
    await user.type(input, "eduard@ejemplo.com");
    expect(input).toHaveValue("eduard@ejemplo.com");
    await expectNoA11yViolations(container);
  });

  it("Separator soporta orientacion horizontal y vertical", async () => {
    const { container } = render(
      <div>
        <Separator />
        <Separator orientation="vertical" />
      </div>,
    );

    const separators = screen.getAllByRole("separator");
    expect(separators).toHaveLength(2);
    expect(separators[1]).toHaveAttribute("aria-orientation", "vertical");
    await expectNoA11yViolations(container);
  });
});
