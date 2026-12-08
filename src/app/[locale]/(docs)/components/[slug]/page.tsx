import * as React from "react";
import { notFound } from "next/navigation";
import {
  getComponentBySlug,
  getComponentsByCategory,
} from "@/entities/component";
import { isValidLocale, SUPPORTED_LOCALES } from "@/shared/i18n";
import { isDynamicParamPlaceholder } from "@/shared/lib/next-params";
import { ComponentDetailView } from "@/views/component-detail/ui/component-detail-view";
import { DocsContentSkeleton } from "@/widgets/docs-shell/ui/docs-content-skeleton";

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
    return <DocsContentSkeleton />;
  }

  const doc = getComponentBySlug(slug);

  if (!isValidLocale(locale) || !doc) {
    notFound();
  }

  return <ComponentDetailView doc={doc} locale={locale} />;
}

export default function LocaleComponentDetailPage({
  params,
}: Readonly<{
  params: Promise<{ locale: string; slug: string }>;
}>) {
  return (
    <React.Suspense fallback={<DocsContentSkeleton />}>
      <ResolvedComponentDetailPage params={params} />
    </React.Suspense>
  );
}
