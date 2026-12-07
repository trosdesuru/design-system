import * as React from "react";
import { notFound } from "next/navigation";
import { DEFAULT_LOCALE, isValidLocale, SUPPORTED_LOCALES } from "@/shared/i18n";
import { isDynamicParamPlaceholder } from "@/shared/lib/next-params";
import { HomeView } from "@/views/home/ui/home-view";

async function ResolvedHomePage({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (isDynamicParamPlaceholder(locale)) {
    return <HomeView locale={DEFAULT_LOCALE} />;
  }

  if (!isValidLocale(locale)) {
    notFound();
  }

  return <HomeView locale={locale} />;
}

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export default function LocaleHomePage({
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
      <ResolvedHomePage params={params} />
    </React.Suspense>
  );
}
