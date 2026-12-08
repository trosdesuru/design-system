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
import { GlassSpotlightCard } from "./glass-spotlight-card";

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
  const totalCount = Object.values(grouped).reduce(
    (sum, items) => sum + items.length,
    0,
  );

  return (
    <section className="min-w-0 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
            {dict.home.exploreHeading}
          </h2>
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            {dict.home.exploreDescription}
          </p>
        </div>

        <Badge
          variant="neutral"
          className="border-border-default/80 bg-surface/65 font-mono text-xs backdrop-blur-md"
        >
          {formatMessage(dict.home.exploreCountLabel, {
            count: String(totalCount),
          })}
        </Badge>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2">
        {CATEGORY_META.map(({ category, Icon }, categoryIndex) => {
          const items = grouped[category];
          return (
            <GlassSpotlightCard
              key={category}
              staggerIndex={categoryIndex}
              className="p-5 sm:p-6"
            >
              <div className="flex h-full min-w-0 flex-col justify-between gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-default/70 pb-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-control border border-border-default/80 bg-canvas/75 text-accent-brand">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="truncate text-base font-semibold tracking-tight text-ink-primary">
                      {dict.categories[category]}
                    </h3>
                  </div>

                  <Badge
                    variant="neutral"
                    className="shrink-0 border-border-default/80 bg-canvas/70 font-mono text-[11px]"
                  >
                    {formatMessage(dict.home.exploreCountLabel, {
                      count: String(items.length),
                    })}
                  </Badge>
                </div>

                <ul className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-2">
                  {items.map((item) => (
                    <li key={item.slug} className="min-w-0">
                      <Link
                        href={localizePath(locale, `/components/${item.slug}`)}
                        className="group/item flex h-full min-w-0 flex-col justify-between gap-1.5 rounded-control border border-border-default/75 bg-canvas/65 p-3 transition-all hover:-translate-y-0.5 hover:border-border-strong hover:bg-subtle/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring motion-reduce:hover:translate-y-0"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate font-mono text-xs font-semibold text-ink-primary group-hover/item:text-accent-brand">
                            {item.name}
                          </span>
                          <IconArrowUpRight
                            className="size-3.5 shrink-0 text-ink-muted transition-transform group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:text-ink-primary"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="line-clamp-2 text-[11px] leading-relaxed text-ink-secondary">
                          {descriptions[item.slug] ?? item.name}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </GlassSpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
