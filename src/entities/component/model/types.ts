export type ComponentCategory =
  | "atoms"
  | "molecules"
  | "organisms"
  | "templates";

export interface PropDefinition {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}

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

export interface ComponentDoc {
  slug: string;
  name: string;
  category: ComponentCategory;
  description: string;
  controls: readonly PreviewControl[];
  props: readonly PropDefinition[];
}

export const CATEGORY_LABELS: Record<ComponentCategory, string> = {
  atoms: "Átomos",
  molecules: "Moléculas",
  organisms: "Organismos",
  templates: "Templates",
};
