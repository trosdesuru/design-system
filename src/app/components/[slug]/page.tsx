import { Suspense } from "react";
import { notFound } from "next/navigation";
import { COMPONENT_CATALOG } from "@/docs/catalog";
import { ComponentPreview } from "@/docs/component-preview";
import { CodeBlock } from "@/docs/code-block";
import { PropsTable } from "@/docs/props-table";
import { Badge } from "@/registry/atoms/badge/badge";
import { Separator } from "@/registry/atoms/separator/separator";

export function generateStaticParams() {
  return COMPONENT_CATALOG.map((item) => ({
    slug: item.slug,
  }));
}

async function ComponentContent({
  params,
}: Readonly<{
  params: Promise<{ slug: string }>;
}>) {
  const { slug } = await params;
  const component = COMPONENT_CATALOG.find((item) => item.slug === slug);

  if (!component) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <Badge variant="neutral" className="uppercase">
          {component.level}
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight">{component.name}</h1>
        <p className="text-base text-ink-secondary">{component.description}</p>
      </div>

      <Separator />

      {/* Playground interactivo */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-muted">
          Vista previa interactiva
        </h2>
        <ComponentPreview
          slug={component.slug}
          controls={component.controls ?? []}
        />
      </section>

      {/* Comando de instalación vía CLI */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-muted">
          Instalación en proyecto consumidor
        </h2>
        <CodeBlock
          title="Terminal"
          language="bash"
          code={component.installCommand}
        />
      </section>

      {/* Ejemplo de código */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-muted">
          Uso
        </h2>
        <CodeBlock
          title={`${component.name}.tsx`}
          language="tsx"
          code={component.usageCode}
        />
      </section>

      {/* Tabla de propiedades tipada */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-muted">
          API y Props
        </h2>
        <PropsTable props={component.props ?? []} />
      </section>
    </div>
  );
}

function ComponentDetailFallback() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="space-y-3">
        <div className="h-5 w-20 rounded-full bg-subtle" />
        <div className="h-9 w-48 rounded-control bg-subtle" />
        <div className="h-5 w-96 max-w-full rounded-control bg-subtle" />
      </div>
      <div className="h-px w-full bg-border-default" />
      <div className="h-56 w-full rounded-surface bg-subtle" />
    </div>
  );
}

export default function ComponentDetailPage({
  params,
}: Readonly<{
  params: Promise<{ slug: string }>;
}>) {
  return (
    <Suspense fallback={<ComponentDetailFallback />}>
      <ComponentContent params={params} />
    </Suspense>
  );
}
