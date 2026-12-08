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
import { GlassSpotlightCard } from "./glass-spotlight-card";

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
    <section className="grid min-w-0 grid-cols-1 gap-8 lg:min-h-[calc(100dvh-7.5rem)] lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-10">
      <div className="min-w-0 space-y-6">
        <div className="space-y-4">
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

          <h1 className="text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl lg:text-[2.85rem] lg:leading-[1.08]">
            {dict.home.title}
          </h1>

          <p className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            {dict.home.description}
          </p>
        </div>

        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Link
            href={firstComponentHref}
            className="inline-flex h-(--control-height-lg) w-full items-center justify-center gap-2 rounded-full bg-accent-primary px-6 text-sm font-medium text-accent-primary-fg shadow-xs transition-all hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:w-auto"
          >
            <span>{dict.home.primaryCta}</span>
            <IconArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>

          <Link
            href={tokensHref}
            className="inline-flex h-(--control-height-lg) w-full items-center justify-center gap-2 rounded-full border border-border-default/80 bg-surface/65 px-6 text-sm font-medium text-ink-primary shadow-2xs backdrop-blur-md transition-colors hover:border-border-strong hover:bg-subtle/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:w-auto"
          >
            <IconPalette className="size-4 shrink-0" aria-hidden="true" />
            <span>{dict.home.secondaryCta}</span>
          </Link>
        </div>

        <GlassSpotlightCard className="p-4">
          <div className="space-y-3.5">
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

            <pre className="max-w-full overflow-x-auto rounded-control border border-border-default/80 bg-canvas/75 px-3.5 py-2.5 font-mono text-xs text-ink-primary">
              <code>{themeCliCommand}</code>
            </pre>

            <dl className="grid min-w-0 grid-cols-1 gap-3 border-t border-border-default/70 pt-3 sm:grid-cols-3">
              <div className="min-w-0">
                <dt className="text-xs text-ink-muted">
                  {dict.home.stats.componentsLabel}
                </dt>
                <dd className="mt-0.5 font-mono text-lg font-bold text-ink-primary">
                  {dynamicComponentCount}
                </dd>
              </div>
              <div className="min-w-0 border-y border-border-default/70 py-2 sm:border-x sm:border-y-0 sm:px-3.5 sm:py-0">
                <dt className="text-xs text-ink-muted">
                  {dict.home.stats.tokensLabel}
                </dt>
                <dd className="mt-0.5 font-mono text-lg font-bold text-ink-primary">
                  {dict.home.stats.tokensValue}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-xs text-ink-muted">
                  {dict.home.stats.wcagLabel}
                </dt>
                <dd className="mt-0.5 font-mono text-lg font-bold text-status-success">
                  {dict.home.stats.wcagValue}
                </dd>
              </div>
            </dl>
          </div>
        </GlassSpotlightCard>
      </div>

      <div className="relative min-w-0">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 -z-10 rounded-[calc(var(--radius-surface)+0.75rem)] bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--accent-brand)_18%,transparent),transparent_72%)] blur-xl"
        />
        <HeroShowcase locale={locale} />
      </div>
    </section>
  );
}
