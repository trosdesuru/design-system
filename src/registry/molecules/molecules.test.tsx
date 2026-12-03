import * as React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { expectNoA11yViolations } from "@/test/a11y";
import { Button } from "@/registry/atoms/button/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card/card";
import { StatCard } from "./stat-card/stat-card";
import { FormField } from "./form-field/form-field";
import { EmptyState } from "./empty-state/empty-state";

describe("Molecules - Estados y WCAG", () => {
  it("Card renderiza su composicion completa sin violaciones WCAG", async () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>Flota activa</CardTitle>
          <CardDescription>Resumen operativo diario</CardDescription>
        </CardHeader>
        <CardContent>48 vehiculos en servicio</CardContent>
        <CardFooter>
          <Button size="sm">Ver detalle</Button>
        </CardFooter>
      </Card>,
    );

    expect(screen.getByText("Flota activa")).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });

  it("StatCard muestra metrica y tendencia accesible", async () => {
    const { container } = render(
      <StatCard
        title="Puntualidad"
        value="98.4%"
        trend={{ value: "+1.2%", direction: "up", label: "vs. semana pasada" }}
      />,
    );

    expect(screen.getByText("98.4%")).toBeInTheDocument();
    expect(screen.getByText("+1.2%")).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });

  it("FormField vincula error mediante aria-describedby y role=alert", async () => {
    const { container } = render(
      <FormField
        label="Matricula"
        required
        error="Formato de matricula invalido"
      />,
    );

    const input = screen.getByLabelText(/Matricula/);
    const alert = screen.getByRole("alert");

    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input.getAttribute("aria-describedby")).toContain(alert.id);
    await expectNoA11yViolations(container);
  });

  it("EmptyState comunica estado vacio y renderiza accion", async () => {
    const { container } = render(
      <EmptyState
        bordered
        title="Sin incidencias"
        description="No hay alertas registradas en este turno."
        action={<Button size="sm">Nueva incidencia</Button>}
      />,
    );

    expect(screen.getByText("Sin incidencias")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Nueva incidencia" }),
    ).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });
});
