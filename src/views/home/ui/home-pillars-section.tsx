import {
  IconBrandCss3,
  IconBuildingBridge,
  IconPackages,
  IconShieldCheck,
} from "@tabler/icons-react";
import { Badge } from "@/registry/atoms/badge/badge";
import { getDictionary, type Locale } from "@/shared/i18n";
import { GlassSpotlightCard } from "./glass-spotlight-card";

const PILLAR_ICONS = [
  IconBrandCss3,
  IconPackages,
  IconShieldCheck,
  IconBuildingBridge,
] as const;

const BENTO_SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-6",
  "lg:col-span-6",
] as const;

export interface HomePillarsSectionProps {
  locale: Locale;
}

export function HomePillarsSection({
  locale,
}: Readonly<HomePillarsSectionProps>) {
  const dict = getDictionary(locale);

  return (
    <section className="min-w-0 space-y-6">
      <div className="max-w-2xl space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
          {dict.home.pillarsHeading}
        </h2>
        <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
          {dict.home.pillarsDescription}
        </p>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
        {dict.home.pillars.map((pillar, index) => {
          const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
          const spanClass = BENTO_SPANS[index % BENTO_SPANS.length];

          return (
            <GlassSpotlightCard
              key={pillar.title}
              staggerIndex={index}
              className={spanClass}
            >
              <div className="flex h-full min-w-0 flex-col justify-between gap-4 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-control border border-border-default/80 bg-canvas/75 text-accent-brand shadow-2xs">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <Badge
                    variant="neutral"
                    className="border-border-default/80 bg-canvas/70 font-mono text-[11px]"
                  >
                    {pillar.badge}
                  </Badge>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-semibold tracking-tight text-ink-primary">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </GlassSpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
