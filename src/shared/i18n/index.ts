import es from "./es.json";
import en from "./en.json";
import { DEFAULT_LOCALE, isValidLocale, type Locale } from "./config";

export * from "./config";

export type Dictionary = typeof es;

const enDictionary: Dictionary = en;

const DICTIONARIES: Record<Locale, Dictionary> = {
  es,
  en: enDictionary,
};

export function getDictionary(locale?: string | null): Dictionary {
  if (isValidLocale(locale)) {
    return DICTIONARIES[locale];
  }
  return DICTIONARIES[DEFAULT_LOCALE];
}

export function formatMessage(
  template: string,
  params: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in params ? String(params[key]) : `{${key}}`,
  );
}
