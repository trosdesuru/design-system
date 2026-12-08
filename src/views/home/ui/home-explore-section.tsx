import * as React from "react";
import Link from "next/link";
import {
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
  const totalCount = Object.values(grouped).reduce(
    (sum, items) => sum + items.length,
    0,
  );

  return (
    <section className="flex min-w-0 flex-col justify-between gap-2.5 rounded-surface border border-border-default/80 bg-surface/60 p-3.5 shadow-xs ring-1 ring-inset ring-ink-primary/5 backdrop-blur-xl lg:col-span-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0 space-y-0.5">
          <h2 className="text-sm font-semibold tracking-tight text-ink-primary">
            {dict.home.exploreHeading}
          </h2>
          <p className="text-xs text-ink-secondary lg:line-clamp-1">
            {dict.home.exploreDescription}
          </p>
        </div>
        <Badge variant="neutral" className="shrink-0 font-mono text-[11px]">
          {formatMessage(dict.home.exploreCountLabel, {
            count: String(totalCount),
          })}
        </Badge>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-2">
        {CATEGORY_META.map(({ category, Icon }) => {
          const items = grouped[category];
          return (
            <div
              key={category}
              className="flex min-w-0 flex-col justify-between gap-2 rounded-control border border-border-default/75 bg-canvas/60 p-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-1.5">
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-control border border-border-default/80 bg-surface/80 text-accent-brand">
                    <Icon className="size-3.5" aria-hidden="true" />
                  </span>
                  <h3 className="truncate text-xs font-semibold text-ink-primary">
                    {dict.categories[category]}
                  </h3>
                </div>
                <span className="font-mono text-[10px] text-ink-muted">
                  {items.length}
                </span>
              </div>

              <ul className="flex flex-wrap gap-1">
                {items.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={localizePath(locale, `/components/${item.slug}`)}
                      className="inline-flex items-center rounded-control border border-border-default/80 bg-surface/75 px-2 py-0.5 font-mono text-[11px] text-ink-secondary transition-colors hover:border-border-strong hover:bg-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
