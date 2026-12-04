export const SUPPORTED_LOCALES = ["es", "en"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "es";
export const LOCALE_COOKIE_NAME = "NEXT_LOCALE";

export const LOCALE_OPTIONS: readonly {
  value: Locale;
  shortLabel: string;
  name: string;
}[] = [
  { value: "es", shortLabel: "ES", name: "Español" },
  { value: "en", shortLabel: "EN", name: "English" },
];

export function isValidLocale(
  value: string | null | undefined,
): value is Locale {
  if (!value) return false;
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function resolveLocaleFromHeader(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return DEFAULT_LOCALE;

  const candidates = acceptLanguage
    .split(",")
    .map((part) => part.split(";")[0]?.trim().toLowerCase() ?? "");

  for (const candidate of candidates) {
    const baseLang = candidate.split("-")[0];
    if (isValidLocale(baseLang)) {
      return baseLang;
    }
  }

  return DEFAULT_LOCALE;
}

export function localizePath(locale: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") {
    return `/${locale}`;
  }
  return `/${locale}${normalized}`;
}

export function switchLocaleInPathname(
  pathname: string,
  targetLocale: Locale,
): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 0 && isValidLocale(segments[0])) {
    segments[0] = targetLocale;
    return `/${segments.join("/")}`;
  }
  return localizePath(targetLocale, pathname);
}
