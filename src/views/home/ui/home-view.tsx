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
import { HomeExploreSection } from "./home-explore-section";
import { HomeHeroSection } from "./home-hero-section";
import { HomePillarsSection } from "./home-pillars-section";

export interface HomeViewProps {
  locale?: Locale;
}

export function HomeView({ locale = DEFAULT_LOCALE }: Readonly<HomeViewProps>) {
  const dict = getDictionary(locale);
  const homePath = localizePath(locale, "/");

  return (
    <SidebarProvider labels={dict.shell.sidebarLabels}>
      <div className="relative flex min-h-dvh w-full flex-col bg-canvas text-ink-primary lg:h-dvh lg:overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-8%,color-mix(in_oklab,var(--accent-brand)_20%,transparent),transparent)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_34%,color-mix(in_oklab,var(--accent-brand)_13%,transparent),transparent_50%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--border-default)_40%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--border-default)_40%,transparent)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_12%,black_20%,transparent_100%)]" />
        </div>

        <DocsSidebarNav locale={locale} pathname={homePath} mobileOnly />
        <LandingNavbar locale={locale} />

        <main
          id="main-content"
          tabIndex={-1}
          className="relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-y-contain pt-16 focus:outline-none lg:overflow-hidden"
        >
          <div className="mx-auto flex w-full min-w-0 max-w-7xl flex-1 flex-col justify-between gap-6 px-4 pt-2 pb-6 sm:px-6 lg:min-h-0 lg:gap-3 lg:px-8 lg:pt-1.5 lg:pb-3">
            <HomeHeroSection locale={locale} />

            <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-3.5">
              <HomePillarsSection locale={locale} />
              <HomeExploreSection locale={locale} />
            </div>

            <DocsFooter locale={locale} />
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
