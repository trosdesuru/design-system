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
import { HeroShowcase } from "@/widgets/hero-showcase/ui/hero-showcase";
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
      <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-canvas text-ink-primary">
        <DocsSidebarNav locale={locale} pathname={homePath} mobileOnly />
        <LandingNavbar locale={locale} />
        <main
          id="main-content"
          tabIndex={-1}
          className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain focus:outline-none"
        >
          <div className="flex min-h-full w-full min-w-0 flex-col justify-between">
            <div className="min-w-0">
              <HomeHeroSection locale={locale} />

              <section className="w-full border-b border-border-default bg-surface/40">
                <div className="mx-auto w-full min-w-0 max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
                  <HeroShowcase locale={locale} />
                </div>
              </section>

              <HomePillarsSection locale={locale} />
              <HomeExploreSection locale={locale} />
            </div>

            <div className="mx-auto w-full min-w-0 max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
              <DocsFooter locale={locale} />
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
