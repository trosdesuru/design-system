"use client";

import * as React from "react";
import Link from "next/link";
import {
  IconAdjustmentsHorizontal,
  IconPalette,
  IconShieldCheck,
} from "@tabler/icons-react";
import { Badge } from "@/registry/atoms/badge/badge";
import { Button } from "@/registry/atoms/button/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/molecules/card/card";
import { EmptyState } from "@/registry/molecules/empty-state/empty-state";
import { StatCard } from "@/registry/molecules/stat-card/stat-card";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/organisms/popover/popover";
import { localizePath, type Locale } from "@/shared/i18n";

export function HeroShowcaseRightEdgeColumn({
  locale,
}: Readonly<{ locale: Locale }>) {
  const isEn = locale === "en";
  const [presetSynced, setPresetSynced] = React.useState(false);

  return (
    <div className="hidden min-w-0 flex-col gap-3.5 xl:flex">
      <Card className="min-w-0 border-border-default/80 bg-surface/80 shadow-md ring-1 ring-inset ring-ink-primary/5 backdrop-blur-xl">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center justify-between gap-2 text-sm">
            <span className="truncate">
              {isEn ? "Token inspector" : "Inspector de tokens"}
            </span>
            <Badge variant="neutral" className="shrink-0 font-mono text-[10px]">
              Popover
            </Badge>
          </CardTitle>
          <CardDescription className="truncate text-xs">
            {isEn
              ? "3-tier CSS variables & WCAG metrics."
              : "Variables CSS de 3 niveles y WCAG."}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-2.5">
          <StatCard
            title="WCAG 2.1 AA"
            value="100%"
            description="vitest-axe"
            icon={<IconShieldCheck className="size-4 text-status-success" />}
            className="border-border-default/75 bg-canvas/75"
          />

          <Popover>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="w-full justify-between bg-canvas/75 font-mono text-xs"
              >
                <span className="truncate">
                  [data-brand=&quot;buswagen&quot;]
                </span>
                <IconAdjustmentsHorizontal
                  className="size-3.5 shrink-0 text-accent-brand"
                  aria-hidden="true"
                />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-64 space-y-2 text-xs">
              <p className="font-semibold text-ink-primary">
                {isEn ? "Semantic Overrides" : "Sobrescritura Semántica"}
              </p>
              <div className="space-y-1 rounded-control border border-border-default bg-canvas p-2 font-mono text-[11px]">
                <p className="text-ink-secondary">--accent-brand: #0284c7;</p>
                <p className="text-ink-secondary">--radius-surface: 0.75rem;</p>
              </div>
              <Link
                href={localizePath(locale, "/tokens")}
                className="inline-flex text-xs font-medium text-accent-brand hover:underline"
              >
                {isEn ? "Open Token Studio →" : "Abrir Token Studio →"}
              </Link>
            </PopoverContent>
          </Popover>
        </CardContent>
      </Card>

      <Card className="flex min-w-0 flex-1 flex-col justify-between border-border-default/80 bg-surface/80 shadow-md ring-1 ring-inset ring-ink-primary/5 backdrop-blur-xl">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center justify-between gap-2 text-sm">
            <span className="truncate">
              {isEn ? "Brand presets" : "Presets de marca"}
            </span>
            <Badge variant="neutral" className="shrink-0 font-mono text-[10px]">
              EmptyState
            </Badge>
          </CardTitle>
          <CardDescription className="truncate text-xs">
            {isEn
              ? "Structured zero-data molecule."
              : "Molécula estructurada sin datos."}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-1 flex-col justify-center">
          <EmptyState
            icon={<IconPalette className="size-4 text-accent-brand" />}
            title={
              presetSynced
                ? isEn
                  ? "Preset ready"
                  : "Preset listo"
                : isEn
                  ? "No custom themes"
                  : "Sin temas propios"
            }
            description={
              isEn
                ? "Override Tier 2 tokens without forking UI."
                : "Personaliza tokens Nivel 2 sin bifurcar UI."
            }
            action={
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setPresetSynced((prev) => !prev)}
              >
                {presetSynced
                  ? isEn
                    ? "Reset state"
                    : "Restablecer"
                  : isEn
                    ? "Create preset"
                    : "Crear preset"}
              </Button>
            }
            className="bg-canvas/65 px-3 py-4"
          />
        </CardContent>
      </Card>
    </div>
  );
}
