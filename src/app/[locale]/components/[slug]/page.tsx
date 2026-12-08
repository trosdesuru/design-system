import * as React from "react";
import { notFound } from "next/navigation";
import {
  getComponentBySlug,
  getComponentsByCategory,
} from "@/entities/component";
import { isValidLocale, SUPPORTED_LOCALES } from "@/shared/i18n";
import { isDynamicParamPlaceholder } from "@/shared/lib/next-params";
import { ComponentDetailView } from "@/views/component-detail/ui/component-detail-view";
import { DocsShell } from "@/widgets/docs-shell/ui/docs-shell";

export function generateStaticParams() {
  const components = Object.values(getComponentsByCategory()).flat();
  return SUPPORTED_LOCALES.flatMap((locale) =>
    components.map((component) => ({
      locale,
      slug: component.slug,
    })),
  );
}

async function ResolvedComponentDetailPage({
  params,
}: Readonly<{
  params: Promise<{ locale: string; slug: string }>;
}>) {
  const { locale, slug } = await params;

  if (isDynamicParamPlaceholder(locale) || isDynamicParamPlaceholder(slug)) {
    return <div className="h-96 animate-pulse rounded-surface bg-subtle" />;
  }

  const doc = getComponentBySlug(slug);

  if (!isValidLocale(locale) || !doc) {
    notFound();
  }

  return (
    <DocsShell locale={locale}>
      <ComponentDetailView doc={doc} locale={locale} />
    </DocsShell>
  );
}

export default function LocaleComponentDetailPage({
  params,
}: Readonly<{
  params: Promise<{ locale: string; slug: string }>;
}>) {
  return (
    <React.Suspense
      fallback={
        <div className="h-96 animate-pulse rounded-surface bg-subtle" />
      }
    >
      <ResolvedComponentDetailPage params={params} />
    </React.Suspense>
  );
}