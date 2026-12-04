import * as React from "react";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/shared/i18n";
import { TokensView } from "@/views/tokens/ui/tokens-view";

async function ResolvedTokensPage({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }
  return <TokensView locale={locale} />;
}

export default function LocaleTokensPage({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>) {
  return (
    <React.Suspense
      fallback={
        <div className="h-64 animate-pulse rounded-surface bg-subtle" />
      }
    >
      <ResolvedTokensPage params={params} />
    </React.Suspense>
  );
}
