import fs from "node:fs";
import path from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { expectNoA11yViolations } from "@/test/a11y";
import { TokensView } from "@/views/tokens/ui/tokens-view";

const ROOT_DIR = process.cwd();

describe("Fase 6 - Gobernanza Microfrontend y Theming Multi-Marca", () => {
  it("encapsula las variables base y resets de theme.css dentro de @layer base", () => {
    const themeCss = fs.readFileSync(
      path.join(ROOT_DIR, "src", "registry", "tokens", "theme.css"),
      "utf-8",
    );

    expect(themeCss).toContain("@layer base {");
    const layerBaseStart = themeCss.indexOf("@layer base {");
    const rootIndex = themeCss.indexOf(":root {");
    const darkIndex = themeCss.indexOf(".dark {");
    const themeInlineIndex = themeCss.indexOf("@theme inline {");

    expect(layerBaseStart).toBeGreaterThan(-1);
    expect(rootIndex).toBeGreaterThan(layerBaseStart);
    expect(darkIndex).toBeGreaterThan(layerBaseStart);
    expect(themeInlineIndex).toBeGreaterThan(darkIndex);
  });

  it("el script E2E y el workflow CI están configurados", () => {
    const e2eScriptPath = path.join(
      ROOT_DIR,
      "scripts",
      "verify-registry-install.mjs",
    );
    expect(fs.existsSync(e2eScriptPath)).toBe(true);

    const pkg = JSON.parse(
      fs.readFileSync(path.join(ROOT_DIR, "package.json"), "utf-8"),
    ) as { scripts?: Record<string, string> };
    expect(pkg.scripts?.["verify:e2e"]).toBe(
      "node scripts/verify-registry-install.mjs",
    );

    const ciWorkflow = fs.readFileSync(
      path.join(ROOT_DIR, ".github", "workflows", "ci.yml"),
      "utf-8",
    );
    expect(ciWorkflow).toContain("npm run verify:e2e");
  });

  it("TokensView renderiza la guía de theming multi-marca en ES y EN sin violaciones WCAG", async () => {
    const { container, rerender } = render(<TokensView locale="es" />);
    expect(
      screen.getByRole("heading", {
        name: "Gobernanza Microfrontend y Tematización Multimarca",
      }),
    ).toBeInTheDocument();
    await expectNoA11yViolations(container);

    rerender(<TokensView locale="en" />);
    expect(
      screen.getByRole("heading", {
        name: "Microfrontend Governance and Multi-Brand Theming",
      }),
    ).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });
});
