import {
  IconBrandCss3,
  IconBuildingBridge,
  IconPackages,
  IconShieldCheck,
} from "@tabler/icons-react";
import { Badge } from "@/registry/atoms/badge/badge";
import { getDictionary, type Locale } from "@/shared/i18n";

const PILLAR_ICONS = [
  IconBrandCss3,
  IconPackages,
  IconShieldCheck,
  IconBuildingBridge,
] as const;

export interface HomePillarsSectionProps {
  locale: Locale;
}

export function HomePillarsSection({
  locale,
}: Readonly<HomePillarsSectionProps>) {
  const dict = getDictionary(locale);

  return (
    <section className="flex min-w-0 flex-col justify-between gap-2.5 rounded-surface border border-border-default/80 bg-surface/60 p-3.5 shadow-xs ring-1 ring-inset ring-ink-primary/5 backdrop-blur-xl lg:col-span-5">
      <div className="space-y-0.5">
        <h2 className="text-sm font-semibold tracking-tight text-ink-primary">
          {dict.home.pillarsHeading}
        </h2>
        <p className="text-xs text-ink-secondary lg:line-clamp-1">
          {dict.home.pillarsDescription}
        </p>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-2">
        {dict.home.pillars.map((pillar, index) => {
          const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
          return (
            <div
              key={pillar.title}
              className="flex min-w-0 flex-col justify-between gap-1.5 rounded-control border border-border-default/75 bg-canvas/60 p-2.5 transition-colors hover:border-border-strong"
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-control border border-border-default/80 bg-surface/80 text-accent-brand">
                  <Icon className="size-3.5" aria-hidden="true" />
                </span>
                <Badge
                  variant="neutral"
                  className="px-1.5 py-0 font-mono text-[10px]"
                >
                  {pillar.badge}
                </Badge>
              </div>
              <div className="min-w-0">
                <h3 className="truncate text-xs font-semibold text-ink-primary">
                  {pillar.title}
                </h3>
                <p className="mt-0.5 text-[11px] leading-snug text-ink-secondary lg:line-clamp-2">
                  {pillar.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
