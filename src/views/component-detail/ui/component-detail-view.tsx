import * as React from "react";
import { SITE_URL } from "@/shared/config/env";
import { CATEGORY_LABELS, type ComponentDoc } from "@/entities/component";
import { CopyButton } from "@/features/copy-snippet/ui/copy-button";
import { ComponentPlayground } from "@/widgets/component-playground/ui/component-playground";
import { PropsTable } from "@/widgets/props-table/ui/props-table";
import { Badge } from "@/registry/atoms/badge/badge";

export interface ComponentDetailViewProps {
  doc: ComponentDoc;
}

export function ComponentDetailView({
  doc,
}: Readonly<ComponentDetailViewProps>) {
  const installCommand = `npx shadcn@latest add ${SITE_URL}/r/${doc.slug}.json`;

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <Badge variant="neutral">{CATEGORY_LABELS[doc.category]}</Badge>
        <h1 className="text-3xl font-bold tracking-tight text-ink-primary">
          {doc.name}
        </h1>
        <p className="text-base text-ink-secondary">{doc.description}</p>
      </header>

      <section className="space-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Instalación CLI
        </h2>
        <div className="flex flex-col gap-3 rounded-surface border border-border-default bg-surface p-3 sm:flex-row sm:items-center sm:justify-between">
          <code className="overflow-x-auto font-mono text-xs text-ink-primary">
            {installCommand}
          </code>
          <CopyButton value={installCommand} label="Copiar comando de instalación" />
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-ink-primary">
          Vista previa interactiva
        </h2>
        <ComponentPlayground slug={doc.slug} controls={doc.controls} />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-ink-primary">
          Referencia de propiedades
        </h2>
        <PropsTable propsList={doc.props} />
      </section>
    </div>
  );
}
