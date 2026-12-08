import * as React from "react";
import Link from "next/link";
import {
  IconArrowUpRight,
  IconBox,
  IconComponents,
  IconLayoutDashboard,
  IconPuzzle,
} from "@tabler/icons-react";
import {
  getComponentsByCategory,
  type ComponentCategory,
} from "@/entities/component";
import { Badge } from "@/registry/atoms/badge/badge";
import {
  formatMessage,
  getDictionary,
  localizePath,
  type Locale,
} from "@/shared/i18n";

const CATEGORY_META: readonly {
  category: ComponentCategory;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { category: "atoms", Icon: IconBox },
  { category: "molecules", Icon: IconPuzzle },
  { category: "organisms", Icon: IconComponents },
  { category: "templates", Icon: IconLayoutDashboard },
];

export interface HomeExploreSectionProps {
  locale: Locale;
}

export function HomeExploreSection({
  locale,
}: Readonly<HomeExploreSectionProps>) {
  const dict = getDictionary(locale);
  const grouped = getComponentsByCategory();
  const descriptions = dict.catalogDescriptions as Record<string, string>;

  return (
    <section className="w-full border-b border-border-default bg-surface/40">
      <div className="mx-auto w-full min-w-0 max-w-7xl space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
            {dict.home.exploreHeading}
          </h2>
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            {dict.home.exploreDescription}
          </p>
        </div>

        <div className="space-y-8">
          {CATEGORY_META.map(({ category, Icon }) => {
            const items = grouped[category];
            return (
              <div key={category} className="min-w-0 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-default pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-control border border-border-default bg-canvas text-accent-brand">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold tracking-tight text-ink-primary">
                      {dict.categories[category]}
                    </h3>
                  </div>
                  <Badge variant="neutral">
                    {formatMessage(dict.home.exploreCountLabel, {
                      count: String(items.length),
                    })}
                  </Badge>
                </div>

                <ul className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {items.map((item) => (
                    <li key={item.slug} className="min-w-0">
                      <Link
                        href={localizePath(locale, `/components/${item.slug}`)}
                        className="group flex h-full min-w-0 flex-col justify-between gap-3 rounded-surface border border-border-default bg-canvas p-4 transition-all hover:border-border-strong hover:bg-subtle/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate font-mono text-sm font-semibold text-ink-primary group-hover:text-accent-brand">
                            {item.name}
                          </span>
                          <IconArrowUpRight
                            className="size-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-primary"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                          {descriptions[item.slug]}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
