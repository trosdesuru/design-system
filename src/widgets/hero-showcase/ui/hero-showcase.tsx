"use client";

import * as React from "react";
import { Badge } from "@/registry/atoms/badge/badge";
import { Button } from "@/registry/atoms/button/button";
import { Label } from "@/registry/atoms/label/label";
import { Separator } from "@/registry/atoms/separator/separator";
import {
  Card,
  CardContent,
  CardDescription,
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
import { HeroShowcaseMiddleColumn } from "./hero-showcase-bento-col2";
import { HeroShowcaseRightEdgeColumn } from "./hero-showcase-bento-col3";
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
      className="h-full min-w-0 overflow-hidden lg:py-1"
    >
      <h2 className="sr-only">{dict.windowTitle}</h2>

      <div className="grid h-full min-w-0 grid-cols-1 gap-3.5 md:grid-cols-2 xl:-mr-14 xl:grid-cols-[1.08fr_1.04fr_0.84fr]">
        <div className="flex min-w-0 flex-col gap-3.5">
          <Card className="flex min-w-0 flex-1 flex-col justify-between border-border-strong/75 bg-surface/80 shadow-md ring-1 ring-inset ring-ink-primary/5 backdrop-blur-xl">
            <CardHeader className="border-b border-border-default/75 pb-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="flex shrink-0 items-center gap-1.5"
                  >
                    <span className="size-2 rounded-full bg-border-strong" />
                    <span className="size-2 rounded-full bg-border-strong" />
                    <span className="size-2 rounded-full bg-accent-brand" />
                  </span>
                  <CardTitle className="truncate font-mono text-xs font-medium text-ink-secondary">
                    {dict.windowTitle}
                  </CardTitle>
                </div>
                <Badge variant="success" className="shrink-0">
                  {dict.liveBadge}
                </Badge>
              </div>
              <CardDescription className="truncate text-xs">
                {SHOWCASE_STACK_SUMMARY}
              </CardDescription>
            </CardHeader>

            <CardContent className="min-w-0 space-y-3.5 pt-3.5">
              <div className="space-y-1.5">
                <Label htmlFor={selectId}>{dict.selectLabel}</Label>
                <Select
                  value={environment}
                  onValueChange={handleEnvironmentChange}
                >
                  <SelectTrigger id={selectId} className="bg-canvas/80">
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

              <HeroShowcaseTabs
                activeTab={activeTab}
                onTabChange={handleTabChange}
                environment={environment}
                releaseId={releaseId}
                onReleaseIdChange={setReleaseId}
                inputId={inputId}
                copy={dict}
              />

              <Separator className="bg-border-default/70" />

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
          </Card>
        </div>

        <HeroShowcaseMiddleColumn locale={locale} />
        <HeroShowcaseRightEdgeColumn locale={locale} />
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
