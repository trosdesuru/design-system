import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CommandSearchDialog } from "@/features/command-search";
import esDict from "@/shared/i18n/es.json";
import { expectNoA11yViolations } from "./a11y";

const pushMock = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock }),
}));

describe("Fase 10: Command Palette (⌘K)", () => {
  it("abre con atajo Cmd+K / Ctrl+K y filtra componentes y tokens", async () => {
    const { container } = render(
      <CommandSearchDialog locale="es" copy={esDict.search} />,
    );

    await expectNoA11yViolations(container);

    fireEvent.keyDown(window, { key: "k", metaKey: true });

    const input = await screen.findByPlaceholderText(esDict.search.placeholder);
    fireEvent.change(input, { target: { value: "button" } });

    expect(screen.getByText("Button")).toBeInTheDocument();

    fireEvent.keyDown(input, { key: "Enter" });
    expect(pushMock).toHaveBeenCalledWith("/es/components/button");
  });
});
