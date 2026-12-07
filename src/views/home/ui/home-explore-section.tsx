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
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/registry/molecules/card/card";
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

  return (
    <section className="min-w-0 space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold tracking-tight text-ink-primary sm:text-xl">
          {dict.home.exploreHeading}
        </h2>
        <p className="text-sm text-ink-secondary">
          {dict.home.exploreDescription}
        </p>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
        {CATEGORY_META.map(({ category, Icon }) => {
          const items = grouped[category];
          return (
            <Card key={category} className="min-w-0">
              <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-control border border-border-default bg-canvas text-accent-brand">
                    <Icon className="size-4" />
                  </span>
                  <CardTitle className="truncate text-base">
                    {dict.categories[category]}
                  </CardTitle>
                </div>
                <Badge variant="neutral" className="shrink-0">
                  {formatMessage(dict.home.exploreCountLabel, {
                    count: String(items.length),
                  })}
                </Badge>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={localizePath(locale, `/components/${item.slug}`)}
                        className="inline-flex items-center rounded-control border border-border-default bg-canvas px-2.5 py-1 font-mono text-xs text-ink-secondary transition-colors hover:border-border-strong hover:bg-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
