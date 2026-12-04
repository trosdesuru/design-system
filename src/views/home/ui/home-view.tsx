import * as React from "react";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { SITE_URL } from "@/shared/config/env";
import {
  DEFAULT_LOCALE,
  getDictionary,
  localizePath,
  type Locale,
} from "@/shared/i18n";
import {
  getComponentsByCategory,
  type ComponentCategory,
} from "@/entities/component";
import { CopyButton } from "@/features/copy-snippet/ui/copy-button";
import { Badge } from "@/registry/atoms/badge/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/molecules/card/card";

const INSTALL_THEME_CMD = `npx shadcn@latest add ${SITE_URL}/r/theme.json`;
const ORDERED_CATEGORIES: readonly ComponentCategory[] = [
  "atoms",
  "molecules",
  "organisms",
  "templates",
];

export interface HomeViewProps {
  locale?: Locale;
}

export function HomeView({ locale = DEFAULT_LOCALE }: Readonly<HomeViewProps>) {
  const grouped = getComponentsByCategory();
  const dict = getDictionary(locale);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <Badge variant="neutral">{dict.home.badge}</Badge>
        <h1 className="text-3xl font-bold tracking-tight text-ink-primary">
          {dict.home.title}
        </h1>
        <p className="max-w-2xl text-base text-ink-secondary">
          {dict.home.description}
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>{dict.home.quickInstallTitle}</CardTitle>
          <CardDescription>{dict.home.quickInstallDescription}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <code className="overflow-x-auto rounded-control border border-border-default bg-canvas px-3 py-2 font-mono text-xs text-ink-primary">
            {INSTALL_THEME_CMD}
          </code>
          <CopyButton
            value={INSTALL_THEME_CMD}
            label={dict.home.copyCliLabel}
            locale={locale}
          />
        </CardContent>
      </Card>

      <section className="grid gap-4 sm:grid-cols-2">
        {ORDERED_CATEGORIES.map((category) => {
          const items = grouped[category];
          return (
            <Card key={category}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{dict.categories[category]}</CardTitle>
                  <Badge variant="neutral">{items.length}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                {items.map((item) => (
                  <Link
                    key={item.slug}
                    href={localizePath(locale, `/components/${item.slug}`)}
                    className="flex items-center justify-between rounded-control px-2.5 py-1.5 text-sm text-ink-secondary transition-colors hover:bg-subtle hover:text-ink-primary"
                  >
                    <span className="font-medium">{item.name}</span>
                    <IconArrowRight className="size-3.5" />
                  </Link>
                ))}
              </CardContent>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
