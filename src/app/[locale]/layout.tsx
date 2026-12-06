import * as React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  DEFAULT_LOCALE,
  getDictionary,
  isValidLocale,
  SUPPORTED_LOCALES,
} from "@/shared/i18n";
import { isDynamicParamPlaceholder } from "@/shared/lib/next-params";
import { DocsShell } from "@/widgets/docs-shell/ui/docs-shell";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const dict = getDictionary(resolvedLocale);

  return {
    title: dict.metadata.title,
    description: dict.metadata.description,
  };
}

async function ResolvedLocaleLayout({
  params,
  children,
}: Readonly<{
  params: Promise<{ locale: string }>;
  children: React.ReactNode;
}>) {
  const { locale } = await params;

  if (isDynamicParamPlaceholder(locale)) {
    return <DocsShell locale={DEFAULT_LOCALE}>{children}</DocsShell>;
  }

  if (!isValidLocale(locale)) {
    notFound();
  }

  return <DocsShell locale={locale}>{children}</DocsShell>;
}

export default function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen bg-canvas p-8">
          <div className="mx-auto h-64 max-w-4xl animate-pulse rounded-surface bg-subtle" />
        </div>
      }
    >
      <ResolvedLocaleLayout params={params}>{children}</ResolvedLocaleLayout>
    </React.Suspense>
  );
}
