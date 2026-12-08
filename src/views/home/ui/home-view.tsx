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
    <div className="flex min-h-dvh w-full flex-col bg-canvas text-ink-primary">
      <LandingNavbar locale={locale} />
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto flex w-full min-w-0 max-w-6xl flex-1 flex-col justify-between gap-14 px-4 pt-8 pb-10 focus:outline-none sm:px-6 sm:pt-12"
      >
        <div className="min-w-0 space-y-12 sm:space-y-16">
          <HomeHeroSection locale={locale} />
          <HomePillarsSection locale={locale} />
          <HomeExploreSection locale={locale} />
        </div>
        <DocsFooter locale={locale} />
      </main>
    </div>
  );
}
