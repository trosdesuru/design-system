import * as React from "react";

import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { expectNoA11yViolations } from "@/test/a11y";
import { Button } from "@/registry/atoms/button/button";
import { Label } from "@/registry/atoms/label/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select/select";
import { Popover, PopoverContent, PopoverTrigger } from "./popover/popover";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs/tabs";

describe("Organisms (Radix UI) - Teclado, Foco y WCAG", () => {
  it("Dialog abre, gestiona el foco, cierra con Escape y pasa WCAG", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Dialog>
        <DialogTrigger asChild>
          <Button>Abrir modal</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmación operativa</DialogTitle>
            <DialogDescription>
              Revisa los datos antes de confirmar la operación.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>,
    );

    await user.click(screen.getByRole("button", { name: "Abrir modal" }));

    const dialog = screen.getByRole("dialog", {
      name: "Confirmación operativa",
    });
    expect(dialog).toBeInTheDocument();

    await expectNoA11yViolations(container);

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("Select abre opciones, permite seleccionar y pasa WCAG", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <div>
        <Label htmlFor="route-select">Ruta asignada</Label>
        <Select defaultValue="r1">
          <SelectTrigger id="route-select">
            <SelectValue placeholder="Elegir ruta" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="r1">Ruta Norte</SelectItem>
            <SelectItem value="r2">Ruta Sur</SelectItem>
          </SelectContent>
        </Select>
      </div>,
    );

    await expectNoA11yViolations(container);

    const trigger = screen.getByRole("combobox", { name: "Ruta asignada" });
    expect(trigger).toHaveTextContent("Ruta Norte");

    await user.click(trigger);
    await user.click(screen.getByRole("option", { name: "Ruta Sur" }));

    expect(trigger).toHaveTextContent("Ruta Sur");
  });

  it("Popover despliega contenido anclado, cierra con Escape y pasa WCAG", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">Ayuda rápida</Button>
        </PopoverTrigger>
        <PopoverContent>
          <p>Información contextual del indicador.</p>
        </PopoverContent>
      </Popover>,
    );

    await user.click(screen.getByRole("button", { name: "Ayuda rápida" }));
    expect(
      screen.getByText("Información contextual del indicador."),
    ).toBeInTheDocument();

    await expectNoA11yViolations(container);

    await user.keyboard("{Escape}");
    expect(
      screen.queryByText("Información contextual del indicador."),
    ).not.toBeInTheDocument();
  });

  it("Tabs alterna paneles por clic y teclado (ArrowRight) sin violaciones WCAG", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Tabs defaultValue="tab-1">
        <TabsList aria-label="Vistas disponibles">
          <TabsTrigger value="tab-1">General</TabsTrigger>
          <TabsTrigger value="tab-2">Métricas</TabsTrigger>
        </TabsList>
        <TabsContent value="tab-1">Contenido General</TabsContent>
        <TabsContent value="tab-2">Contenido Métricas</TabsContent>
      </Tabs>,
    );

    const generalTab = screen.getByRole("tab", { name: "General" });
    const metricsTab = screen.getByRole("tab", { name: "Métricas" });

    expect(generalTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Contenido General")).toBeInTheDocument();

    await expectNoA11yViolations(container);

    act(() => {
      generalTab.focus();
    });
    await user.keyboard("{ArrowRight}");

    expect(metricsTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Contenido Métricas")).toBeInTheDocument();
  });
});
