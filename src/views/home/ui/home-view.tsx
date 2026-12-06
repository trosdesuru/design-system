import * as React from "react";
import Link from "next/link";
import {
  IconArrowRight,
  IconBox,
  IconComponents,
  IconLayoutDashboard,
  IconPalette,
  IconPuzzle,
  IconTerminal2,
} from "@tabler/icons-react";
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
import { SITE_URL } from "@/shared/config/env";
import {
  DEFAULT_LOCALE,
  formatMessage,
  getDictionary,
  localizePath,
  type Locale,
} from "@/shared/i18n";
import { HeroShowcase } from "@/widgets/hero-showcase/ui/hero-showcase";

const CATEGORY_META: readonly {
  category: ComponentCategory;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { category: "atoms", Icon: IconBox },
  { category: "molecules", Icon: IconPuzzle },
  { category: "organisms", Icon: IconComponents },
  { category: "templates", Icon: IconLayoutDashboard },
];

export interface HomeViewProps {
  locale?: Locale;
}

export function HomeView({ locale = DEFAULT_LOCALE }: Readonly<HomeViewProps>) {
  const dict = getDictionary(locale);
  const grouped = getComponentsByCategory();

  const themeCliCommand = `npx shadcn@latest add ${SITE_URL}/r/theme.json`;
  const firstComponentHref = localizePath(locale, "/components/button");
  const tokensHref = localizePath(locale, "/tokens");

  return (
    <div className="space-y-14">
      {/* HERO EDITORIAL + VITRINA INTERACTIVA EN VIVO */}
      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="space-y-6">
          <div className="space-y-3">
            <Badge variant="neutral">{dict.home.badge}</Badge>
            <h1 className="text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              {dict.home.title}
            </h1>
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              {dict.home.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={firstComponentHref}
              className="inline-flex h-(--control-height-md) items-center justify-center gap-2 rounded-control bg-accent-primary px-4 text-sm font-medium text-accent-primary-fg transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <span>{dict.home.primaryCta}</span>
              <IconArrowRight className="size-4" aria-hidden="true" />
            </Link>

            <Link
              href={tokensHref}
              className="inline-flex h-(--control-height-md) items-center justify-center gap-2 rounded-control border border-border-default bg-surface px-4 text-sm font-medium text-ink-primary transition-colors hover:border-border-strong hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <IconPalette className="size-4" aria-hidden="true" />
              <span>{dict.home.secondaryCta}</span>
            </Link>
          </div>

          {/* Métricas clave del sistema */}
          <dl className="grid grid-cols-3 gap-3 rounded-surface border border-border-default bg-surface p-4">
            <div>
              <dt className="text-xs text-ink-muted">
                {dict.home.stats.componentsLabel}
              </dt>
              <dd className="mt-0.5 font-mono text-lg font-bold text-ink-primary">
                {dict.home.stats.componentsValue}
              </dd>
            </div>
            <div className="border-x border-border-default px-3">
              <dt className="text-xs text-ink-muted">
                {dict.home.stats.tokensLabel}
              </dt>
              <dd className="mt-0.5 font-mono text-lg font-bold text-ink-primary">
                {dict.home.stats.tokensValue}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-ink-muted">
                {dict.home.stats.wcagLabel}
              </dt>
              <dd className="mt-0.5 font-mono text-lg font-bold text-status-success">
                {dict.home.stats.wcagValue}
              </dd>
            </div>
          </dl>

          {/* Instalación rápida CLI */}
          <div>
            <h2 className="sr-only">{dict.home.quickInstallTitle}</h2>
            <Card>
              <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <IconTerminal2
                      className="size-4 text-accent-brand"
                      aria-hidden="true"
                    />
                    <span>{dict.home.quickInstallTitle}</span>
                  </CardTitle>
                  <CardDescription>
                    {dict.home.quickInstallDescription}
                  </CardDescription>
                </div>
                <CopyButton
                  value={themeCliCommand}
                  label={dict.home.copyCliLabel}
                  locale={locale}
                />
              </CardHeader>
              <CardContent>
                <pre className="overflow-x-auto rounded-control border border-border-default bg-canvas px-3.5 py-2.5 font-mono text-xs text-ink-primary">
                  <code>{themeCliCommand}</code>
                </pre>
              </CardContent>
            </Card>
          </div>
        </div>

        <HeroShowcase locale={locale} />
      </section>

      {/* PILARES DE ARQUITECTURA */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight text-ink-primary">
            {dict.home.pillarsHeading}
          </h2>
          <p className="text-sm text-ink-secondary">
            {dict.home.pillarsDescription}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {dict.home.pillars.map((pillar) => (
            <Card
              key={pillar.title}
              className="transition-colors hover:border-border-strong"
            >
              <CardHeader className="space-y-2">
                <div>
                  <Badge variant="neutral">{pillar.badge}</Badge>
                </div>
                <CardTitle className="text-base">{pillar.title}</CardTitle>
                <CardDescription>{pillar.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* EXPLORACIÓN POR NIVEL ATÓMICO */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight text-ink-primary">
            {dict.home.exploreHeading}
          </h2>
          <p className="text-sm text-ink-secondary">
            {dict.home.exploreDescription}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {CATEGORY_META.map(({ category, Icon }) => {
            const items = grouped[category];
            return (
              <Card key={category}>
                <CardHeader className="flex flex-row items-center justify-between gap-2 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex size-8 items-center justify-center rounded-control border border-border-default bg-canvas text-accent-brand">
                      <Icon className="size-4" />
                    </span>
                    <CardTitle className="text-base">
                      {dict.categories[category]}
                    </CardTitle>
                  </div>
                  <Badge variant="neutral">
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
                          href={localizePath(
                            locale,
                            `/components/${item.slug}`,
                          )}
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
    </div>
  );
}
