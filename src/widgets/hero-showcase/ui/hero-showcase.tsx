"use client";

import * as React from "react";
import { IconLayersIntersect, IconSlideshow } from "@tabler/icons-react";
import { Badge } from "@/registry/atoms/badge/badge";
import { Button } from "@/registry/atoms/button/button";
import { Label } from "@/registry/atoms/label/label";
import { Separator } from "@/registry/atoms/separator/separator";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/molecules/card/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/organisms/select/select";
import {
  DEFAULT_LOCALE,
  formatMessage,
  getDictionary,
  type Locale,
} from "@/shared/i18n";
import {
  DEFAULT_RELEASE_ID,
  SHOWCASE_STACK_SUMMARY,
  type EnvironmentId,
} from "../model/hero-showcase.data";
import { HeroShowcaseDialog } from "./hero-showcase-dialog";
import { HeroShowcaseTabs } from "./hero-showcase-tabs";

export interface HeroShowcaseProps {
  locale?: Locale;
}

export function HeroShowcase({
  locale = DEFAULT_LOCALE,
}: Readonly<HeroShowcaseProps>) {
  const dict = getDictionary(locale).home.heroShowcase;

  const [activeTab, setActiveTab] = React.useState<string>("overview");
  const [environment, setEnvironment] =
    React.useState<EnvironmentId>("production");
  const [releaseId, setReleaseId] = React.useState<string>(DEFAULT_RELEASE_ID);
  const [dialogOpen, setDialogOpen] = React.useState<boolean>(false);
  const [announcement, setAnnouncement] = React.useState<string>("");

  const environmentLabels: Record<EnvironmentId, string> = {
    production: dict.envProduction,
    staging: dict.envStaging,
    preview: dict.envPreview,
  };

  const handleTabChange = (nextTab: string) => {
    setActiveTab(nextTab);
    const tabLabel =
      nextTab === "overview" ? dict.tabOverview : dict.tabControls;
    setAnnouncement(formatMessage(dict.announcedTab, { tab: tabLabel }));
  };

  const handleEnvironmentChange = (value: string) => {
    const nextEnv = value as EnvironmentId;
    setEnvironment(nextEnv);
    setAnnouncement(
      formatMessage(dict.announcedEnv, { env: environmentLabels[nextEnv] }),
    );
  };

  const handleReset = () => {
    setEnvironment("production");
    setReleaseId(DEFAULT_RELEASE_ID);
    setActiveTab("overview");
  };

  const handleConfirmDeployment = () => {
    setDialogOpen(false);
    setAnnouncement(
      formatMessage(dict.announcedConfirmed, {
        release: releaseId || DEFAULT_RELEASE_ID,
        env: environmentLabels[environment],
      }),
    );
  };

  const selectId = `hero-env-select-${locale}`;
  const inputId = `hero-release-input-${locale}`;

  return (
    <div
      data-slot="hero-showcase"
      className="min-w-0 space-y-5 overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex shrink-0 items-center gap-1.5"
          >
            <span className="size-2.5 rounded-full bg-border-strong" />
            <span className="size-2.5 rounded-full bg-border-strong" />
            <span className="size-2.5 rounded-full bg-accent-brand" />
          </span>
          <h2 className="truncate font-mono text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            {dict.windowTitle}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden font-mono text-[11px] text-ink-muted md:inline">
            {SHOWCASE_STACK_SUMMARY}
          </span>
          <Badge variant="success">{dict.liveBadge}</Badge>
        </div>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
        <Card className="flex min-w-0 flex-col justify-between border-border-strong/75 bg-canvas shadow-xs lg:col-span-5">
          <CardHeader className="border-b border-border-default pb-4">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="flex items-center gap-2 text-sm">
                <IconLayersIntersect
                  className="size-4 shrink-0 text-accent-brand"
                  aria-hidden="true"
                />
                <span>{dict.selectLabel}</span>
              </CardTitle>
              <Badge variant="neutral">Radix Select</Badge>
            </div>
            <CardDescription>{dict.kpiLatencyDesc}</CardDescription>
          </CardHeader>

          <CardContent className="space-y-4 pt-5">
            <div className="space-y-1.5">
              <Label htmlFor={selectId}>{dict.selectLabel}</Label>
              <Select
                value={environment}
                onValueChange={handleEnvironmentChange}
              >
                <SelectTrigger id={selectId}>
                  <SelectValue placeholder={dict.selectPlaceholder} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="production">
                    {dict.envProduction}
                  </SelectItem>
                  <SelectItem value="staging">{dict.envStaging}</SelectItem>
                  <SelectItem value="preview">{dict.envPreview}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="rounded-control border border-border-default bg-surface p-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-ink-muted">
                  {dict.dialogEnvironmentLabel}
                </span>
                <span className="truncate font-mono font-medium text-ink-primary">
                  {environmentLabels[environment]}
                </span>
              </div>
              <Separator className="my-2.5" />
              <div className="flex items-center justify-between gap-2">
                <span className="text-ink-muted">
                  {dict.dialogReleaseLabel}
                </span>
                <span className="font-mono font-medium text-accent-brand">
                  {releaseId || DEFAULT_RELEASE_ID}
                </span>
              </div>
            </div>
          </CardContent>

          <CardFooter className="border-t border-border-default bg-surface/60 py-2.5">
            <p className="truncate font-mono text-[11px] text-ink-muted">
              @theme inline · WCAG 2.1 AA
            </p>
          </CardFooter>
        </Card>

        <Card className="flex min-w-0 flex-col justify-between border-border-strong/75 bg-canvas shadow-xs lg:col-span-7">
          <CardHeader className="border-b border-border-default pb-4">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="flex items-center gap-2 text-sm">
                <IconSlideshow
                  className="size-4 shrink-0 text-accent-brand"
                  aria-hidden="true"
                />
                <span>{dict.tabOverview}</span>
              </CardTitle>
              <Badge variant="neutral">Tabs · Input · Dialog</Badge>
            </div>
            <CardDescription>{dict.dialogDescription}</CardDescription>
          </CardHeader>

          <CardContent className="space-y-5 pt-5">
            <HeroShowcaseTabs
              activeTab={activeTab}
              onTabChange={handleTabChange}
              environment={environment}
              releaseId={releaseId}
              onReleaseIdChange={setReleaseId}
              inputId={inputId}
              copy={dict}
            />

            <Separator />

            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <HeroShowcaseDialog
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                environmentLabel={environmentLabels[environment]}
                releaseId={releaseId}
                onConfirm={handleConfirmDeployment}
                copy={dict}
              />

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleReset}
                className="w-full sm:w-auto"
              >
                {dict.resetButton}
              </Button>
            </div>
          </CardContent>

          <CardFooter className="border-t border-border-default bg-surface/60 py-2.5">
            <p className="truncate font-mono text-[11px] text-ink-muted">
              {SHOWCASE_STACK_SUMMARY}
            </p>
          </CardFooter>
        </Card>
      </div>

      <span
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {announcement}
      </span>
    </div>
  );
}
