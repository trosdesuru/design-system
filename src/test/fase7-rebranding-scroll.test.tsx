import fs from "node:fs";
import path from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { expectNoA11yViolations } from "@/test/a11y";
import { DocsShell } from "@/widgets/docs-shell/ui/docs-shell";

vi.mock("next/navigation", () => ({
  usePathname: () => "/es",
  useRouter: () => ({ push: vi.fn() }),
}));

const ROOT_DIR = process.cwd();
const LEGACY_TOKEN = ["tros", "desuru"].join("");

describe("Fase 7 - Rebranding designsystemcn, Identidad SVG y Scroll Independiente", () => {
  it("elimina toda referencia a la marca anterior en manifiestos, configuracion, i18n y CI", () => {
    const filesToAudit = [
      "package.json",
      "registry.json",
      "README.md",
      ".github/workflows/ci.yml",
      "src/shared/config/site.ts",
      "src/shared/i18n/es.json",
      "src/shared/i18n/en.json",
    ];

    for (const relPath of filesToAudit) {
      const fullPath = path.join(ROOT_DIR, relPath);
      if (!fs.existsSync(fullPath)) continue;
      const content = fs.readFileSync(fullPath, "utf-8").toLowerCase();
      expect(
        content.includes(LEGACY_TOKEN),
        `Se encontró una referencia antigua en ${relPath}`,
      ).toBe(false);
    }

    const registryJson = JSON.parse(
      fs.readFileSync(path.join(ROOT_DIR, "registry.json"), "utf-8"),
    ) as { name?: string; homepage?: string };
    expect(registryJson.name).toBe("designsystemcn");
    expect(registryJson.homepage).toBe("https://suruestudio.com");
  });

  it("dispone de favicon SVG en src/app/icon.svg y logo vectorial en public/brand/logo.svg", () => {
    const iconSvgPath = path.join(ROOT_DIR, "src", "app", "icon.svg");
    const brandLogoPath = path.join(ROOT_DIR, "public", "brand", "logo.svg");

    expect(fs.existsSync(iconSvgPath)).toBe(true);
    expect(fs.existsSync(brandLogoPath)).toBe(true);
    expect(fs.readFileSync(iconSvgPath, "utf-8")).toContain("<svg");
    expect(fs.readFileSync(brandLogoPath, "utf-8")).toContain("<svg");
  });

  it("DocsShell renderiza el logo SVG con dimensiones fijas y contenedores de scroll independientes sin violaciones WCAG", async () => {
    const { container } = render(
      <DocsShell locale="es">
        <div>Contenido de prueba</div>
      </DocsShell>,
    );

    const shell = container.querySelector<HTMLElement>(
      '[data-slot="dashboard-shell"]',
    );
    const sidebarContent = container.querySelector<HTMLElement>(
      '[data-slot="sidebar-content"]',
    );
    const mainArea = container.querySelector<HTMLElement>(
      '[data-slot="dashboard-main"]',
    );

    expect(shell?.className).toContain("h-dvh");
    expect(shell?.className).toContain("overflow-hidden");
    expect(sidebarContent?.className).toContain("overflow-y-auto");
    expect(mainArea?.className).toContain("overflow-y-auto");

    const brandLink = screen.getByRole("link", { name: "designsystemcn" });
    const logoImg = brandLink.querySelector("img");
    expect(logoImg).not.toBeNull();
    expect(logoImg).toHaveAttribute("src", "/brand/logo.svg");
    expect(logoImg).toHaveAttribute("width", "28");
    expect(logoImg).toHaveAttribute("height", "28");

    await expectNoA11yViolations(container);
  });
});
