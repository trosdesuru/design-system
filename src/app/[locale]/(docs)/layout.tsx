import * as React from "react";
import { notFound } from "next/navigation";
import {
  DEFAULT_LOCALE,
  isValidLocale,
  SUPPORTED_LOCALES,
} from "@/shared/i18n";
import { isDynamicParamPlaceholder } from "@/shared/lib/next-params";
import { DocsShell } from "@/widgets/docs-shell/ui/docs-shell";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

interface DocsGroupLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

async function ResolvedDocsGroupLayout({
  children,
  params,
}: Readonly<DocsGroupLayoutProps>) {
  const { locale } = await params;

  if (isDynamicParamPlaceholder(locale)) {
    return <DocsShell locale={DEFAULT_LOCALE}>{children}</DocsShell>;
  }

  if (!isValidLocale(locale)) {
    notFound();
  }

  return <DocsShell locale={locale}>{children}</DocsShell>;
}

export default function DocsGroupLayout(props: Readonly<DocsGroupLayoutProps>) {
  return (
    <React.Suspense
      fallback={<DocsShell locale={DEFAULT_LOCALE}>{props.children}</DocsShell>}
    >
      <ResolvedDocsGroupLayout {...props} />
    </React.Suspense>
  );
}
