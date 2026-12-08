import * as React from "react";
import { notFound } from "next/navigation";
import { DEFAULT_LOCALE, isValidLocale, SUPPORTED_LOCALES } from "@/shared/i18n";
import { isDynamicParamPlaceholder } from "@/shared/lib/next-params";
import { TokensView } from "@/views/tokens/ui/tokens-view";
import { DocsShell } from "@/widgets/docs-shell/ui/docs-shell";

async function ResolvedTokensPage({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (isDynamicParamPlaceholder(locale)) {
    return (
      <DocsShell locale={DEFAULT_LOCALE}>
        <TokensView locale={DEFAULT_LOCALE} />
      </DocsShell>
    );
  }

  if (!isValidLocale(locale)) {
    notFound();
  }

  return (
    <DocsShell locale={locale}>
      <TokensView locale={locale} />
    </DocsShell>
  );
}

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export default function LocaleTokensPage({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  return (
    <React.Suspense
      fallback={
        <div className="h-96 animate-pulse rounded-surface bg-subtle" />
      }
    >
      <ResolvedTokensPage params={params} />
    </React.Suspense>
  );
}