import { DEFAULT_LOCALE, type Locale } from "@/shared/i18n";
import { HomeExploreSection } from "./home-explore-section";
import { HomeHeroSection } from "./home-hero-section";
import { HomePillarsSection } from "./home-pillars-section";

export interface HomeViewProps {
  locale?: Locale;
}

export function HomeView({ locale = DEFAULT_LOCALE }: Readonly<HomeViewProps>) {
  return (
    <div className="min-w-0 space-y-10 sm:space-y-14">
      <HomeHeroSection locale={locale} />
      <HomePillarsSection locale={locale} />
      <HomeExploreSection locale={locale} />
    </div>
  );
}
