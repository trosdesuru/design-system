import * as React from "react";
import { notFound } from "next/navigation";
import { COMPONENT_CATALOG, getComponentBySlug } from "@/entities/component";
import { DEFAULT_LOCALE } from "@/shared/i18n";
import { ComponentDetailView } from "@/views/component-detail/ui/component-detail-view";
import { DocsShell } from "@/widgets/docs-shell/ui/docs-shell";

export function generateStaticParams() {
  return COMPONENT_CATALOG.map((item) => ({ slug: item.slug }));
}

async function ResolvedComponentDetail({
  params,
}: Readonly<{ params: Promise<{ slug: string }> }>) {
  const { slug } = await params;
  const doc = getComponentBySlug(slug);
  if (!doc) notFound();
  return (
    <DocsShell locale={DEFAULT_LOCALE}>
      <ComponentDetailView doc={doc} locale={DEFAULT_LOCALE} />
    </DocsShell>
  );
}

export default function ComponentDetailPage({
  params,
}: Readonly<{ params: Promise<{ slug: string }> }>) {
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
