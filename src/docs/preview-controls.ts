export type PreviewControlValue = string | boolean;

export type PreviewValues = Record<string, PreviewControlValue>;

export type PreviewControl =
  | {
      type: "select";
      key: string;
      label: string;
      options: readonly string[];
      defaultValue: string;
    }
  | {
      type: "boolean";
      key: string;
      label: string;
      defaultValue: boolean;
    }
  | {
      type: "text";
      key: string;
      label: string;
      placeholder?: string;
      defaultValue: string;
    };

export function getInitialControlValues(
  controls: readonly PreviewControl[],
): PreviewValues {
  const initial: PreviewValues = {};
  for (const control of controls) {
    initial[control.key] = control.defaultValue;
  }
  return initial;
}
