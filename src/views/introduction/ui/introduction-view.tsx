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
import {
  DEFAULT_LOCALE,
  getDictionary,
  localizePath,
  type Locale,
} from "@/shared/i18n";

export interface IntroductionViewProps {
  locale?: Locale;
}

export function IntroductionView({
  locale = DEFAULT_LOCALE,
}: Readonly<IntroductionViewProps>) {
  const dict = getDictionary(locale);
  const tokensHref = localizePath(locale, "/tokens");
  const firstComponentHref = localizePath(locale, "/components/button");

  return (
    <div className="min-w-0 space-y-10 sm:space-y-12">
      <header className="min-w-0 space-y-4">
        <Badge variant="brand">{dict.intro.badge}</Badge>
        <h1 className="text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
          {dict.intro.title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-ink-secondary sm:text-base">
          {dict.intro.description}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href={tokensHref}
            className="inline-flex h-(--control-height-md) items-center gap-2 rounded-control bg-accent-primary px-4 text-sm font-medium text-accent-primary-fg transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
          >
            <IconPalette className="size-4 shrink-0" aria-hidden="true" />
            <span>{dict.intro.ctaTokens}</span>
          </Link>
          <Link
            href={firstComponentHref}
            className="inline-flex h-(--control-height-md) items-center gap-2 rounded-control border border-border-default bg-surface px-4 text-sm font-medium text-ink-primary transition-colors hover:border-border-strong hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
          >
            <span>{dict.intro.ctaComponents}</span>
            <IconArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </header>

      <section className="min-w-0 space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold tracking-tight text-ink-primary sm:text-xl">
            {dict.intro.quickStartTitle}
          </h2>
          <p className="text-sm text-ink-secondary">
            {dict.intro.quickStartDescription}
          </p>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-4">
          {dict.intro.steps.map((item) => (
            <Card key={item.step} className="min-w-0">
              <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="neutral">{item.step}</Badge>
                    <CardTitle className="flex items-center gap-1.5 text-base">
                      <IconTerminal2
                        className="size-4 shrink-0 text-accent-brand"
                        aria-hidden="true"
                      />
                      <span>{item.title}</span>
                    </CardTitle>
                  </div>
                  <CardDescription>{item.description}</CardDescription>
                </div>
                <CopyButton
                  value={item.command}
                  label={item.title}
                  locale={locale}
                />
              </CardHeader>
              <CardContent>
                <pre className="max-w-full overflow-x-auto rounded-control border border-border-default bg-canvas px-3.5 py-2.5 font-mono text-xs text-ink-primary">
                  <code>{item.command}</code>
                </pre>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="min-w-0 space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold tracking-tight text-ink-primary sm:text-xl">
            {dict.intro.architectureHeading}
          </h2>
          <p className="text-sm text-ink-secondary">
            {dict.intro.architectureDescription}
          </p>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
          {dict.intro.layers.map((layer) => (
            <Card key={layer.badge} className="min-w-0">
              <CardHeader className="space-y-2">
                <div>
                  <Badge variant="brand">{layer.badge}</Badge>
                </div>
                <CardTitle className="text-base">{layer.title}</CardTitle>
                <CardDescription>{layer.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
