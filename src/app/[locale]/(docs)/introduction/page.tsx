import * as React from "react";
import { notFound } from "next/navigation";
import {
  DEFAULT_LOCALE,
  isValidLocale,
  SUPPORTED_LOCALES,
} from "@/shared/i18n";
import { isDynamicParamPlaceholder } from "@/shared/lib/next-params";
import { IntroductionView } from "@/views/introduction/ui/introduction-view";
import { DocsContentSkeleton } from "@/widgets/docs-shell/ui/docs-content-skeleton";

interface IntroductionPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

async function IntroductionContent({
  params,
}: Readonly<IntroductionPageProps>) {
  const { locale } = await params;

  if (isDynamicParamPlaceholder(locale)) {
    return <IntroductionView locale={DEFAULT_LOCALE} />;
  }

  if (!isValidLocale(locale)) {
    notFound();
  }

  return <IntroductionView locale={locale} />;
}

export default function LocalizedIntroductionPage(
  props: Readonly<IntroductionPageProps>,
) {
  return (
    <React.Suspense fallback={<DocsContentSkeleton />}>
      <IntroductionContent {...props} />
    </React.Suspense>
  );
}
