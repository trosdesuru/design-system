import {
  IconBrandCss3,
  IconBuildingBridge,
  IconPackages,
  IconShieldCheck,
} from "@tabler/icons-react";
import { Badge } from "@/registry/atoms/badge/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/registry/molecules/card/card";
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
    <section className="w-full border-b border-border-default">
      <div className="mx-auto w-full min-w-0 max-w-7xl space-y-8 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
            {dict.home.pillarsHeading}
          </h2>
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            {dict.home.pillarsDescription}
          </p>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dict.home.pillars.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
            return (
              <Card
                key={pillar.title}
                className="flex min-w-0 flex-col justify-between border-border-default bg-surface/70 transition-colors hover:border-border-strong"
              >
                <CardHeader className="space-y-3 pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-control border border-border-default bg-canvas text-accent-brand">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <Badge variant="neutral" className="font-mono text-[11px]">
                      {pillar.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-base">{pillar.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {pillar.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
