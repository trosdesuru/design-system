import axe from "axe-core";
import { expect } from "vitest";

export async function expectNoA11yViolations(container: HTMLElement) {
  const results = await axe.run(container, {
    rules: {
      "color-contrast": { enabled: false },
    },
  });

  const formattedViolations = results.violations
    .map(
      (violation) =>
        `[${violation.id}] ${violation.help} (${violation.nodes.length} nodos)`,
    )
    .join("\n");

  expect(results.violations, formattedViolations).toHaveLength(0);
}
