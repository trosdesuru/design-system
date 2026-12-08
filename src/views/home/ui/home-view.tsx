import { DEFAULT_LOCALE, type Locale } from "@/shared/i18n";
import { DocsFooter } from "@/widgets/docs-shell/ui/docs-footer";
import { LandingNavbar } from "@/widgets/docs-shell/ui/landing-navbar";
import { HomeExploreSection } from "./home-explore-section";
import { HomeHeroSection } from "./home-hero-section";
import { HomePillarsSection } from "./home-pillars-section";

export interface HomeViewProps {
  locale?: Locale;
}

export function HomeView({ locale = DEFAULT_LOCALE }: Readonly<HomeViewProps>) {
  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-canvas text-ink-primary">
      <LandingNavbar locale={locale} />
      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain focus:outline-none"
      >
        <div className="mx-auto flex min-h-full w-full min-w-0 max-w-6xl flex-col justify-between gap-14 px-4 pt-6 pb-10 sm:px-6 sm:pt-10">
          <div className="min-w-0 space-y-12 sm:space-y-16">
            <HomeHeroSection locale={locale} />
            <HomePillarsSection locale={locale} />
            <HomeExploreSection locale={locale} />
          </div>
          <DocsFooter locale={locale} />
        </div>
      </main>
    </div>
  );
}
