import * as React from "react";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/shared/i18n";
import { IntroductionView } from "@/views/introduction/ui/introduction-view";
import { DocsShell } from "@/widgets/docs-shell/ui/docs-shell";

interface IntroductionPageProps {
  params: Promise<{ locale: string }>;
}

async function IntroductionContent({
  params,
}: Readonly<IntroductionPageProps>) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }
  return (
    <DocsShell locale={locale}>
      <IntroductionView locale={locale} />
    </DocsShell>
  );
}

export default function LocalizedIntroductionPage(
  props: Readonly<IntroductionPageProps>,
) {
  return (
    <React.Suspense fallback={null}>
      <IntroductionContent {...props} />
    </React.Suspense>
  );
}
