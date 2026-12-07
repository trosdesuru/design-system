import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { getDictionary } from "@/shared/i18n";
import { HomeView } from "@/views/home/ui/home-view";
import { DocsShell } from "@/widgets/docs-shell/ui/docs-shell";

vi.mock("next/navigation", () => ({
  usePathname: () => "/es",
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
}));

describe("Fase 11 · Auditoría Responsive (375px / 768px / 1280px+)", () => {
  it("blinda HomeView y HeroShowcase contra desbordamientos horizontales en móvil y tablet", () => {
    const { container } = render(<HomeView locale="es" />);

    const showcase = container.querySelector('[data-slot="hero-showcase"]');
    expect(showcase).not.toBeNull();
    expect(showcase?.className).toContain("min-w-0");
    expect(showcase?.className).toContain("overflow-hidden");

    const preBlock = container.querySelector("pre");
    expect(preBlock).not.toBeNull();
    expect(preBlock?.className).toContain("overflow-x-auto");
    expect(preBlock?.className).toContain("max-w-full");

    const statsList = container.querySelector("dl");
    expect(statsList?.className).toContain("grid-cols-1");
    expect(statsList?.className).toContain("sm:grid-cols-3");
  });

  it("compacta el Topbar de DocsShell en móvil (<640px) y mantiene el footer accesible", () => {
    const dictEs = getDictionary("es");
    const { container } = render(
      <DocsShell locale="es">
        <p>Contenido de prueba responsive</p>
      </DocsShell>,
    );

    const registryTag = screen.getByText(dictEs.shell.registryTag);
    expect(registryTag.className).toContain("hidden");
    expect(registryTag.className).toContain("sm:inline-flex");

    const footer = container.querySelector('[data-slot="docs-footer"]');
    expect(footer).not.toBeNull();
    expect(footer?.className).toContain("min-w-0");
  });
});
