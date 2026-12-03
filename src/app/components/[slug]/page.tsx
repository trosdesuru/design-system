import * as React from "react";
import { notFound } from "next/navigation";
import { COMPONENT_CATALOG, getComponentBySlug } from "@/entities/component";
import { ComponentDetailView } from "@/views/component-detail/ui/component-detail-view";

export function generateStaticParams() {
  return COMPONENT_CATALOG.map((item) => ({ slug: item.slug }));
}

async function ResolvedComponentDetail({
  params,
}: Readonly<{ params: Promise<{ slug: string }> }>) {
  const { slug } = await params;
  const doc = getComponentBySlug(slug);
  if (!doc) notFound();
  return <ComponentDetailView doc={doc} />;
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
