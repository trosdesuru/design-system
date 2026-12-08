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
import { CommandSpotlightViewport } from "./command-spotlight-viewport";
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

        <CommandSpotlightViewport>
          <div className="mx-auto flex min-h-full w-full min-w-0 max-w-7xl flex-col justify-between gap-14 px-4 pt-4 pb-12 sm:px-6 sm:pt-8 sm:pb-16 lg:gap-20 lg:px-8">
            <div className="min-w-0 space-y-16 sm:space-y-24">
              <HomeHeroSection locale={locale} />
              <HomePillarsSection locale={locale} />
              <HomeExploreSection locale={locale} />
            </div>

            <DocsFooter locale={locale} />
          </div>
        </CommandSpotlightViewport>
      </div>
    </SidebarProvider>
  );
}
