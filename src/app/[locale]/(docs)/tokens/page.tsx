import * as React from "react";
import { notFound } from "next/navigation";
import {
  DEFAULT_LOCALE,
  isValidLocale,
  SUPPORTED_LOCALES,
} from "@/shared/i18n";
import { isDynamicParamPlaceholder } from "@/shared/lib/next-params";
import { TokensView } from "@/views/tokens/ui/tokens-view";
import { DocsContentSkeleton } from "@/widgets/docs-shell/ui/docs-content-skeleton";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

async function ResolvedTokensPage({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (isDynamicParamPlaceholder(locale)) {
    return <TokensView locale={DEFAULT_LOCALE} />;
  }

  if (!isValidLocale(locale)) {
    notFound();
  }

  return <TokensView locale={locale} />;
}

export default function LocaleTokensPage({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  return (
    <React.Suspense fallback={<DocsContentSkeleton />}>
      <ResolvedTokensPage params={params} />
    </React.Suspense>
  );
}
