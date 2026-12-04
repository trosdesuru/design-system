import * as React from "react";
import { notFound } from "next/navigation";
import { COMPONENT_CATALOG, getComponentBySlug } from "@/entities/component";
import { isValidLocale, SUPPORTED_LOCALES } from "@/shared/i18n";
import { ComponentDetailView } from "@/views/component-detail/ui/component-detail-view";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.flatMap((locale) =>
    COMPONENT_CATALOG.map((item) => ({ locale, slug: item.slug })),
  );
}

async function ResolvedComponentDetail({
  params,
}: Readonly<{ params: Promise<{ locale: string; slug: string }> }>) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }
  const doc = getComponentBySlug(slug);
  if (!doc) {
    notFound();
  }
  return <ComponentDetailView doc={doc} locale={locale} />;
}

export default function ComponentDetailPage({
  params,
}: Readonly<{ params: Promise<{ locale: string; slug: string }> }>) {
  return (
    <React.Suspense
      fallback={
        <div className="h-64 animate-pulse rounded-surface bg-subtle" />
      }
    >
      <ResolvedComponentDetail params={params} />
    </React.Suspense>
  );
}
