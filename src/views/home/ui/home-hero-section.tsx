import Link from "next/link";
import {
  IconArrowRight,
  IconPalette,
  IconTerminal2,
} from "@tabler/icons-react";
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
import { getDictionary, localizePath, type Locale } from "@/shared/i18n";
import { HeroShowcase } from "@/widgets/hero-showcase/ui/hero-showcase";

export interface HomeHeroSectionProps {
  locale: Locale;
}

export function HomeHeroSection({ locale }: Readonly<HomeHeroSectionProps>) {
  const dict = getDictionary(locale);
  const themeCliCommand = `npx shadcn@latest add ${SITE_URL}/r/theme.json`;
  const firstComponentHref = localizePath(locale, "/components/button");
  const tokensHref = localizePath(locale, "/tokens");

  return (
    <section className="grid min-w-0 gap-6 sm:gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
      <div className="min-w-0 space-y-6">
        <div className="space-y-3">
          <Badge variant="neutral">{dict.home.badge}</Badge>
          <h1 className="text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl lg:text-4xl">
            {dict.home.title}
          </h1>
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            {dict.home.description}
          </p>
        </div>

        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Link
            href={firstComponentHref}
            className="inline-flex h-(--control-height-md) w-full items-center justify-center gap-2 rounded-control bg-accent-primary px-4 text-sm font-medium text-accent-primary-fg transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:w-auto"
          >
            <span>{dict.home.primaryCta}</span>
            <IconArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>

          <Link
            href={tokensHref}
            className="inline-flex h-(--control-height-md) w-full items-center justify-center gap-2 rounded-control border border-border-default bg-surface px-4 text-sm font-medium text-ink-primary transition-colors hover:border-border-strong hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:w-auto"
          >
            <IconPalette className="size-4 shrink-0" aria-hidden="true" />
            <span>{dict.home.secondaryCta}</span>
          </Link>
        </div>

        <dl className="grid grid-cols-1 gap-3 rounded-surface border border-border-default bg-surface p-3.5 sm:grid-cols-3 sm:p-4">
          <div className="min-w-0">
            <dt className="text-xs text-ink-muted">
              {dict.home.stats.componentsLabel}
            </dt>
            <dd className="mt-0.5 font-mono text-lg font-bold text-ink-primary">
              {dict.home.stats.componentsValue}
            </dd>
          </div>
          <div className="min-w-0 border-y border-border-default py-2.5 sm:border-x sm:border-y-0 sm:px-3 sm:py-0">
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

        <div className="min-w-0">
          <h2 className="sr-only">{dict.home.quickInstallTitle}</h2>
          <Card className="min-w-0">
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 space-y-1">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <IconTerminal2
                    className="size-4 shrink-0 text-accent-brand"
                    aria-hidden="true"
                  />
                  <span>{dict.home.quickInstallTitle}</span>
                </CardTitle>
                <CardDescription>
                  {dict.home.quickInstallDescription}
                </CardDescription>
              </div>
              <div className="shrink-0 self-start">
                <CopyButton
                  value={themeCliCommand}
                  label={dict.home.copyCliLabel}
                  locale={locale}
                />
              </div>
            </CardHeader>
            <CardContent className="min-w-0">
              <pre className="max-w-full overflow-x-auto rounded-control border border-border-default bg-canvas px-3.5 py-2.5 font-mono text-xs text-ink-primary">
                <code>{themeCliCommand}</code>
              </pre>
            </CardContent>
          </Card>
        </div>
      </div>

      <HeroShowcase locale={locale} />
    </section>
  );
}
