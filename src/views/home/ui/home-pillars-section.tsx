import { Badge } from "@/registry/atoms/badge/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/molecules/card/card";
import { getDictionary, type Locale } from "@/shared/i18n";

export interface HomePillarsSectionProps {
  locale: Locale;
}

export function HomePillarsSection({
  locale,
}: Readonly<HomePillarsSectionProps>) {
  const dict = getDictionary(locale);

  return (
    <section className="min-w-0 space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold tracking-tight text-ink-primary sm:text-xl">
          {dict.home.pillarsHeading}
        </h2>
        <p className="text-sm text-ink-secondary">
          {dict.home.pillarsDescription}
        </p>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
        {dict.home.pillars.map((pillar) => (
          <Card
            key={pillar.title}
            className="min-w-0 transition-colors hover:border-border-strong"
          >
            <CardHeader className="space-y-2">
              <div>
                <Badge variant="neutral">{pillar.badge}</Badge>
              </div>
              <CardTitle className="text-base">{pillar.title}</CardTitle>
              <CardDescription>{pillar.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}
