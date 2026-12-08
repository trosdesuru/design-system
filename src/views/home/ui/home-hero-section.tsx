import Link from "next/link";
import {
  IconArrowRight,
  IconPalette,
  IconSparkles,
  IconTerminal2,
} from "@tabler/icons-react";
import { getComponentsByCategory } from "@/entities/component";
import { CopyButton } from "@/features/copy-snippet/ui/copy-button";
import { Badge } from "@/registry/atoms/badge/badge";
import { SITE_URL } from "@/shared/config/env";
import { getDictionary, localizePath, type Locale } from "@/shared/i18n";
import { HeroShowcase } from "@/widgets/hero-showcase/ui/hero-showcase";

export interface HomeHeroSectionProps {
  locale: Locale;
}

export function HomeHeroSection({ locale }: Readonly<HomeHeroSectionProps>) {
  const dict = getDictionary(locale);
  const grouped = getComponentsByCategory();
  const dynamicComponentCount = Object.values(grouped).reduce(
    (total, items) => total + items.length,
    0,
  );

  const themeCliCommand = `npx shadcn@latest add ${SITE_URL}/r/theme.json`;
  const firstComponentHref = localizePath(locale, "/components/button");
  const tokensHref = localizePath(locale, "/tokens");

  return (
    <section className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-6">
      <div className="min-w-0 space-y-4 lg:space-y-3.5">
        <div className="space-y-2.5">
          <Badge
            variant="neutral"
            className="gap-1.5 border-border-default/80 bg-surface/65 px-3 py-1 shadow-2xs backdrop-blur-md"
          >
            <IconSparkles
              className="size-3.5 text-accent-brand"
              aria-hidden="true"
            />
            <span>{dict.home.badge}</span>
          </Badge>

          <h1 className="text-2xl font-bold tracking-tight text-ink-primary sm:text-4xl lg:text-[2.3rem] lg:leading-[1.08] xl:text-[2.6rem]">
            {dict.home.title}
          </h1>

          <p className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
            {dict.home.description}
          </p>
        </div>

        <div className="flex flex-col items-stretch gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
          <Link
            href={firstComponentHref}
            className="inline-flex h-(--control-height-md) w-full items-center justify-center gap-2 rounded-full bg-accent-primary px-5 text-sm font-medium text-accent-primary-fg shadow-xs transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:w-auto"
          >
            <span>{dict.home.primaryCta}</span>
            <IconArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>

          <Link
            href={tokensHref}
            className="inline-flex h-(--control-height-md) w-full items-center justify-center gap-2 rounded-full border border-border-default/80 bg-surface/65 px-5 text-sm font-medium text-ink-primary shadow-2xs backdrop-blur-md transition-colors hover:border-border-strong hover:bg-subtle/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:w-auto"
          >
            <IconPalette className="size-4 shrink-0" aria-hidden="true" />
            <span>{dict.home.secondaryCta}</span>
          </Link>
        </div>

        <div className="min-w-0 space-y-2.5 rounded-surface border border-border-default/80 bg-surface/65 p-3 shadow-xs ring-1 ring-inset ring-ink-primary/5 backdrop-blur-xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <IconTerminal2
                className="size-4 shrink-0 text-accent-brand"
                aria-hidden="true"
              />
              <h2 className="truncate text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                {dict.home.quickInstallTitle}
              </h2>
            </div>
            <CopyButton
              value={themeCliCommand}
              label={dict.home.copyCliLabel}
              locale={locale}
            />
          </div>

          <pre className="max-w-full overflow-x-auto rounded-control border border-border-default/80 bg-canvas/75 px-3 py-2 font-mono text-xs text-ink-primary">
            <code>{themeCliCommand}</code>
          </pre>

          <dl className="grid min-w-0 grid-cols-1 gap-2 border-t border-border-default/70 pt-2.5 sm:grid-cols-3">
            <div className="flex items-baseline justify-between gap-2 sm:block">
              <dt className="text-[11px] text-ink-muted">
                {dict.home.stats.componentsLabel}
              </dt>
              <dd className="font-mono text-base font-bold text-ink-primary">
                {dynamicComponentCount}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-2 border-y border-border-default/70 py-1.5 sm:block sm:border-x sm:border-y-0 sm:px-3 sm:py-0">
              <dt className="text-[11px] text-ink-muted">
                {dict.home.stats.tokensLabel}
              </dt>
              <dd className="font-mono text-base font-bold text-ink-primary">
                {dict.home.stats.tokensValue}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-2 sm:block">
              <dt className="text-[11px] text-ink-muted">
                {dict.home.stats.wcagLabel}
              </dt>
              <dd className="font-mono text-base font-bold text-status-success">
                {dict.home.stats.wcagValue}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <HeroShowcase locale={locale} />
    </section>
  );
}
