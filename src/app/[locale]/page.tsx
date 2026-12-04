import * as React from "react";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/shared/i18n";
import { HomeView } from "@/views/home/ui/home-view";

async function ResolvedHomePage({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }
  return <HomeView locale={locale} />;
}

export default function LocaleHomePage({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>) {
  return (
    <React.Suspense
      fallback={
        <div className="h-64 animate-pulse rounded-surface bg-subtle" />
      }
    >
      <ResolvedHomePage params={params} />
    </React.Suspense>
  );
}
