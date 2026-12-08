import * as React from "react";
import { SITE_URL } from "@/shared/config/env";
import { DEFAULT_LOCALE, getDictionary, type Locale } from "@/shared/i18n";
import { type ComponentDoc } from "@/entities/component";
import { CopyButton } from "@/features/copy-snippet/ui/copy-button";
import { ComponentPlayground } from "@/widgets/component-playground/ui/component-playground";
import { PropsTable } from "@/widgets/props-table/ui/props-table";
import { Badge } from "@/registry/atoms/badge/badge";

export interface ComponentDetailViewProps {
  doc: ComponentDoc;
  locale?: Locale;
}

export function ComponentDetailView({
  doc,
  locale = DEFAULT_LOCALE,
}: Readonly<ComponentDetailViewProps>) {
  const installCommand = `npx shadcn@latest add ${SITE_URL}/r/${doc.slug}.json`;
  const dict = getDictionary(locale);
  const catalogDescriptions = dict.catalogDescriptions as Record<
    string,
    string
  >;
  const localizedDescription = catalogDescriptions[doc.slug] ?? doc.description;

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <Badge variant="neutral">{dict.categories[doc.category]}</Badge>
        <h1 className="text-3xl font-bold tracking-tight text-ink-primary">
          {doc.name}
        </h1>
        <p className="text-base text-ink-secondary">{localizedDescription}</p>
      </header>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-ink-primary">
          {dict.componentDetail.previewHeading}
        </h2>
        <ComponentPlayground
          slug={doc.slug}
          controls={doc.controls}
          locale={locale}
        />
      </section>
      <section className="space-y-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
          {dict.componentDetail.cliHeading}
        </h3>

        <div className="flex flex-col gap-3 rounded-surface border border-border-default bg-surface p-3 sm:flex-row sm:items-center sm:justify-between">
          <code className="overflow-x-auto font-mono text-xs text-ink-secondary">
            {installCommand}
          </code>
          <CopyButton
            value={installCommand}
            label={dict.componentDetail.copyInstallLabel}
            locale={locale}
          />
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-ink-primary">
          {dict.componentDetail.propsHeading}
        </h2>
        <PropsTable propsList={doc.props} locale={locale} />
      </section>
    </div>
  );
}
