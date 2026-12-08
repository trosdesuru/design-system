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
    <section className="relative w-full overflow-hidden border-b border-border-default bg-[radial-gradient(ellipse_75%_60%_at_50%_-10%,color-mix(in_oklab,var(--accent-brand)_14%,transparent),transparent)]">
      <div className="mx-auto w-full min-w-0 max-w-7xl px-4 pt-22 pb-12 sm:px-6 sm:pt-30 sm:pb-16 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-col items-start text-left lg:items-center lg:text-center">
          <Badge variant="neutral" className="gap-1.5 px-3 py-1">
            <IconSparkles
              className="size-3.5 text-accent-brand"
              aria-hidden="true"
            />
            <span>{dict.home.badge}</span>
          </Badge>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-ink-primary sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
            {dict.home.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {dict.home.description}
          </p>

          <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
            <Link
              href={firstComponentHref}
              className="inline-flex h-(--control-height-lg) w-full items-center justify-center gap-2 rounded-full bg-accent-primary px-6 text-sm font-medium text-accent-primary-fg shadow-xs transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:w-auto"
            >
              <span>{dict.home.primaryCta}</span>
              <IconArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>

            <Link
              href={tokensHref}
              className="inline-flex h-(--control-height-lg) w-full items-center justify-center gap-2 rounded-full border border-border-default bg-surface/90 px-6 text-sm font-medium text-ink-primary transition-colors hover:border-border-strong hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:w-auto"
            >
              <IconPalette className="size-4 shrink-0" aria-hidden="true" />
              <span>{dict.home.secondaryCta}</span>
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-10 grid w-full min-w-0 max-w-5xl grid-cols-1 gap-4 lg:grid-cols-[1.25fr_0.75fr] lg:items-stretch">
          <div className="flex min-w-0 flex-col justify-between gap-3 rounded-surface border border-border-default bg-surface/90 p-4 shadow-xs backdrop-blur-xs">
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

            <pre className="max-w-full overflow-x-auto rounded-control border border-border-default bg-canvas px-3.5 py-2.5 font-mono text-xs text-ink-primary">
              <code>{themeCliCommand}</code>
            </pre>
          </div>

          <dl className="grid min-w-0 grid-cols-1 gap-3 rounded-surface border border-border-default bg-surface/90 p-4 shadow-xs sm:grid-cols-3 lg:items-center">
            <div className="min-w-0">
              <dt className="text-xs text-ink-muted">
                {dict.home.stats.componentsLabel}
              </dt>
              <dd className="mt-1 font-mono text-xl font-bold text-ink-primary">
                {dynamicComponentCount}
              </dd>
            </div>
            <div className="min-w-0 border-y border-border-default py-2.5 sm:border-x sm:border-y-0 sm:px-3.5 sm:py-0">
              <dt className="text-xs text-ink-muted">
                {dict.home.stats.tokensLabel}
              </dt>
              <dd className="mt-1 font-mono text-xl font-bold text-ink-primary">
                {dict.home.stats.tokensValue}
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="text-xs text-ink-muted">
                {dict.home.stats.wcagLabel}
              </dt>
              <dd className="mt-1 font-mono text-xl font-bold text-status-success">
                {dict.home.stats.wcagValue}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
