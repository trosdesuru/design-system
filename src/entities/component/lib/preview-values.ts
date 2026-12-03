import type { PreviewControl, PreviewValues } from "../model/types";

export function getInitialControlValues(
  controls: readonly PreviewControl[],
): PreviewValues {
  const initial: PreviewValues = {};
  for (const control of controls) {
    initial[control.key] = control.defaultValue;
  }
  return initial;
}
