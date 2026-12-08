import Link from "next/link";
import { IconArrowRight, IconSparkles } from "@tabler/icons-react";
import { getComponentsByCategory } from "@/entities/component";
import { Badge } from "@/registry/atoms/badge/badge";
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

  const firstComponentHref = localizePath(locale, "/components/button");
  const tokensHref = localizePath(locale, "/tokens");

  return (
    <section className="flex min-h-0 w-full min-w-0 flex-1 flex-col gap-24 px-4 pt-3 pb-4 sm:px-6 lg:flex-row lg:items-stretch lg:gap-8 lg:py-3 lg:pr-0 lg:pl-6 xl:gap-12">
      <div className="flex min-w-0 flex-col justify-between gap-5 lg:w-[38%] lg:max-w-[32rem] lg:shrink-0 lg:py-1 xl:w-[36%]">
        <div className="min-w-0 space-y-4 xl:space-y-5">
          <div className="space-y-3">
            <Badge
              variant="neutral"
              className="gap-1.5 border-accent-brand/25 bg-accent-brand/10 px-3 py-1 text-accent-brand"
            >
              <IconSparkles className="size-3.5 shrink-0" aria-hidden="true" />
              <span>{dict.home.badge}</span>
            </Badge>

            <h1 className="text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl lg:text-[2.4rem] lg:leading-[1.06] xl:text-[2.85rem]">
              {dict.home.title}
            </h1>

            <p className="max-w-lg text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              {dict.home.description}
            </p>
          </div>

          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <Link
              href={firstComponentHref}
              className="inline-flex h-(--control-height-lg) w-full items-center justify-center gap-2 rounded-control bg-accent-primary px-5 text-sm font-medium text-accent-primary-fg shadow-xs transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:w-auto"
            >
              <span>{dict.home.primaryCta}</span>
              <IconArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>

            <Link
              href={tokensHref}
              className="inline-flex h-(--control-height-lg) w-full items-center justify-center gap-2 rounded-control border border-border-default/80 bg-surface/75 px-5 text-sm font-medium text-ink-primary shadow-2xs backdrop-blur-md transition-colors hover:border-border-strong hover:bg-subtle/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:w-auto"
            >
              <span>{dict.home.secondaryCta}</span>
            </Link>
          </div>
        </div>
        <dl className="grid min-w-0 grid-cols-1 gap-2 rounded-surface border border-border-default/75 bg-surface/60 px-3.5 py-2.5 backdrop-blur-md sm:grid-cols-3">
          <div className="flex items-baseline justify-between sm:block">
            <dt className="text-[11px] text-ink-muted">
              {dict.home.stats.componentsLabel}
            </dt>
            <dd className="font-mono text-base font-bold text-ink-primary">
              {dynamicComponentCount}
            </dd>
          </div>
          <div className="flex items-baseline justify-between border-y border-border-default/70 py-1 sm:block sm:border-x sm:border-y-0 sm:px-3 sm:py-0">
            <dt className="text-[11px] text-ink-muted">
              {dict.home.stats.tokensLabel}
            </dt>
            <dd className="font-mono text-base font-bold text-ink-primary">
              {dict.home.stats.tokensValue}
            </dd>
          </div>
          <div className="flex items-baseline justify-between sm:block">
            <dt className="text-[11px] text-ink-muted">
              {dict.home.stats.wcagLabel}
            </dt>
            <dd className="font-mono text-base font-bold text-status-success">
              {dict.home.stats.wcagValue}
            </dd>
          </div>
        </dl>
      </div>

      <div className="min-h-0 min-w-0 flex-1 lg:overflow-hidden">
        <HeroShowcase locale={locale} />
      </div>
    </section>
  );
}
