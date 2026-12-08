import * as React from "react";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/shared/i18n";

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

async function LocaleBoundary({
  children,
  params,
}: Readonly<LocaleLayoutProps>) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }
  return <>{children}</>;
}

export default function LocaleLayout(props: Readonly<LocaleLayoutProps>) {
  return (
    <React.Suspense fallback={<>{props.children}</>}>
      <LocaleBoundary {...props} />
    </React.Suspense>
  );
}
