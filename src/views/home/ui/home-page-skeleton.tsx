import { SidebarProvider } from "@/registry/organisms/sidebar/sidebar";
import {
  DEFAULT_LOCALE,
  getDictionary,
  localizePath,
  type Locale,
} from "@/shared/i18n";
import { DocsFooter } from "@/widgets/docs-shell/ui/docs-footer";
import { DocsSidebarNav } from "@/widgets/docs-shell/ui/docs-sidebar-nav";
import { LandingNavbar } from "@/widgets/docs-shell/ui/landing-navbar";
import { HomeHeroSkeleton } from "./home-hero-skeleton";

export interface HomePageSkeletonProps {
  locale?: Locale;
}

export function HomePageSkeleton({
  locale = DEFAULT_LOCALE,
}: Readonly<HomePageSkeletonProps>) {
  const dict = getDictionary(locale);
  const homePath = localizePath(locale, "/");

  return (
    <SidebarProvider labels={dict.shell.sidebarLabels}>
      <div className="relative flex min-h-dvh w-full flex-col bg-canvas text-ink-primary lg:h-dvh lg:overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_68%_46%,color-mix(in_oklab,var(--accent-brand)_30%,transparent),transparent_72%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_40%_at_22%_10%,color-mix(in_oklab,var(--accent-brand)_20%,transparent),transparent_68%)]" />
        </div>

        <DocsSidebarNav locale={locale} pathname={homePath} mobileOnly />
        <LandingNavbar locale={locale} />

        <main
          id="main-content"
          tabIndex={-1}
          className="relative z-10 flex min-h-0 flex-1 flex-col justify-between overflow-y-auto overscroll-y-contain pt-16 focus:outline-none lg:overflow-hidden"
        >
          <HomeHeroSkeleton />

          <div className="mx-auto w-full min-w-0 max-w-7xl shrink-0 px-4 pt-2 pb-3 sm:px-6 lg:px-8">
            <DocsFooter locale={locale} />
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
