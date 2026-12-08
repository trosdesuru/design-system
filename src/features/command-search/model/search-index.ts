import { COMPONENT_CATALOG } from "@/entities/component";
import {
  GEOMETRY_TOKENS,
  SEMANTIC_TOKENS,
} from "@/entities/token/model/tokens";
import type { Locale } from "@/shared/i18n/config";

export type SearchItemGroup = "pages" | "components" | "tokens";

export interface CommandSearchItem {
  id: string;
  group: SearchItemGroup;
  title: string;
  subtitle: string;
  href: string;
  keywords: string[];
}

export function buildCommandSearchIndex(
  locale: Locale,
  labels: {
    homeTitle: string;
    homeSubtitle: string;
    introTitle?: string;
    introSubtitle?: string;
    tokensTitle: string;
    tokensSubtitle: string;
    tokenBadge: string;
  },
): CommandSearchItem[] {
  const defaultIntroTitle = locale === "en" ? "Introduction" : "Introducción";
  const defaultIntroSubtitle =
    locale === "en"
      ? "Platform architecture, CLI workflow, and FSD layers"
      : "Arquitectura de la plataforma, flujo CLI y capas FSD";

  const pages: CommandSearchItem[] = [
    {
      id: "page-home",
      group: "pages",
      title: labels.homeTitle,
      subtitle: labels.homeSubtitle,
      href: `/${locale}`,
      keywords: ["inicio", "home", "overview", "showcase", "landing"],
    },
    {
      id: "page-introduction",
      group: "pages",
      title: labels.introTitle ?? defaultIntroTitle,
      subtitle: labels.introSubtitle ?? defaultIntroSubtitle,
      href: `/${locale}/introduction`,
      keywords: [
        "intro",
        "introducción",
        "introduction",
        "arquitectura",
        "architecture",
        "cli",
        "fsd",
      ],
    },
    {
      id: "page-tokens",
      group: "pages",
      title: labels.tokensTitle,
      subtitle: labels.tokensSubtitle,
      href: `/${locale}/tokens`,
      keywords: ["tokens", "css", "theme", "colors", "variables", "tailwind"],
    },
  ];

  const components: CommandSearchItem[] = COMPONENT_CATALOG.map((item) => ({
    id: `component-${item.slug}`,
    group: "components",
    title: item.name,
    subtitle: item.description,
    href: `/${locale}/components/${item.slug}`,
    keywords: [item.slug, item.category, item.name.toLowerCase()],
  }));

  const semanticItems: CommandSearchItem[] = SEMANTIC_TOKENS.map((item) => ({
    id: `token-${item.token}`,
    group: "tokens",
    title: item.token,
    subtitle: `${labels.tokenBadge} · ${item.utility}`,
    href: `/${locale}/tokens#${item.token.replace(/^--/, "")}`,
    keywords: [item.token, item.utility, item.usage],
  }));

  const geometryItems: CommandSearchItem[] = GEOMETRY_TOKENS.map((item) => ({
    id: `token-${item.token}`,
    group: "tokens",
    title: item.token,
    subtitle: `${labels.tokenBadge} · ${item.utility}`,
    href: `/${locale}/tokens#${item.token.replace(/^--/, "")}`,
    keywords: [item.token, item.utility, item.description],
  }));

  return [...pages, ...components, ...semanticItems, ...geometryItems];
}

export function filterCommandSearchItems(
  items: CommandSearchItem[],
  rawQuery: string,
): CommandSearchItem[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return items.slice(0, 12);

  return items.filter(
    (item) =>
      item.title.toLowerCase().includes(query) ||
      item.subtitle.toLowerCase().includes(query) ||
      item.keywords.some((kw) => kw.toLowerCase().includes(query)),
  );
}
