import * as React from "react";
import type { Metadata } from "next";
import { SITE_CONFIG, SITE_URL } from "@/shared/config/env";

import { notFound } from "next/navigation";
import { isValidLocale, SUPPORTED_LOCALES } from "@/shared/i18n";
import { DocsShell } from "@/widgets/docs-shell/ui/docs-shell";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_CONFIG.name} · Sistema de Diseño y Registry`,
    template: `%s · ${SITE_CONFIG.name}`,
  },
  description:
    "Sistema de diseño, accesible (WCAG AA) y distribuible mediante shadcn CLI.",
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    siteName: SITE_CONFIG.name,
    url: SITE_URL,
    type: "website",
  },
};

async function ResolvedLocaleLayout({
  params,
  children,
}: Readonly<{
  params: Promise<{ locale: string }>;
  children: React.ReactNode;
}>) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }
  return <DocsShell locale={locale}>{children}</DocsShell>;
}

export default function LocaleLayout({
  params,
  children,
}: Readonly<{
  params: Promise<{ locale: string }>;
  children: React.ReactNode;
}>) {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen bg-canvas p-8">
          <div className="mx-auto h-64 max-w-4xl animate-pulse rounded-surface bg-subtle" />
        </div>
      }
    >
      <ResolvedLocaleLayout params={params}>{children}</ResolvedLocaleLayout>
    </React.Suspense>
  );
}
