"use client";

import * as React from "react";
import { IconActivity, IconShieldCheck } from "@tabler/icons-react";
import { Badge } from "@/registry/atoms/badge/badge";
import { Button } from "@/registry/atoms/button/button";
import { Input } from "@/registry/atoms/input/input";
import { Label } from "@/registry/atoms/label/label";
import { Separator } from "@/registry/atoms/separator/separator";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/molecules/card/card";
import { StatCard } from "@/registry/molecules/stat-card/stat-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/organisms/select/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/organisms/tabs/tabs";
import {
  DEFAULT_LOCALE,
  formatMessage,
  getDictionary,
  type Locale,
} from "@/shared/i18n";
import {
  DEFAULT_RELEASE_ID,
  LATENCY_BY_ENV,
  SHOWCASE_STACK_SUMMARY,
  type EnvironmentId,
} from "../model/hero-showcase.data";
import { HeroShowcaseDialog } from "./hero-showcase-dialog";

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
    <div className="min-w-0">
      <h2 className="sr-only">{dict.windowTitle}</h2>
      <Card
        data-slot="hero-showcase"
        className="min-w-0 overflow-hidden border-border-strong/80 bg-surface shadow-sm"
      >
        <CardHeader className="flex flex-row items-center justify-between gap-3 border-b border-border-default pb-3.5">
          <div className="flex min-w-0 items-center gap-2">
            <span aria-hidden="true" className="flex shrink-0 items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-border-strong" />
              <span className="size-2.5 rounded-full bg-border-strong" />
              <span className="size-2.5 rounded-full bg-accent-brand" />
            </span>
            <CardTitle className="truncate font-mono text-xs font-medium text-ink-secondary">
              {dict.windowTitle}
            </CardTitle>
          </div>

          <Badge variant="success" className="shrink-0">
            {dict.liveBadge}
          </Badge>
        </CardHeader>

        <CardContent className="min-w-0 space-y-5 pt-5">
          <div className="space-y-1.5">
            <Label htmlFor={selectId}>{dict.selectLabel}</Label>
            <Select value={environment} onValueChange={handleEnvironmentChange}>
              <SelectTrigger id={selectId}>
                <SelectValue placeholder={dict.selectPlaceholder} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="production">{dict.envProduction}</SelectItem>
                <SelectItem value="staging">{dict.envStaging}</SelectItem>
                <SelectItem value="preview">{dict.envPreview}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Tabs value={activeTab} onValueChange={handleTabChange}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="overview" className="min-w-0 truncate">
                {dict.tabOverview}
              </TabsTrigger>
              <TabsTrigger value="controls" className="min-w-0 truncate">
                {dict.tabControls}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-4 space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="min-w-0">
                  <StatCard
                    title={dict.kpiLatencyTitle}
                    value={LATENCY_BY_ENV[environment]}
                    description={dict.kpiLatencyDesc}
                    icon={<IconActivity className="size-4 text-accent-brand" />}
                  />
                </div>
                <div className="min-w-0">
                  <StatCard
                    title={dict.kpiA11yTitle}
                    value="100%"
                    description={dict.kpiA11yDesc}
                    icon={
                      <IconShieldCheck className="size-4 text-status-success" />
                    }
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="controls" className="mt-4 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor={inputId}>{dict.inputLabel}</Label>
                <Input
                  id={inputId}
                  value={releaseId}
                  onChange={(event) => setReleaseId(event.target.value)}
                  placeholder={dict.inputPlaceholder}
                />
              </div>
            </TabsContent>
          </Tabs>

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

        <CardFooter className="border-t border-border-default bg-canvas/60 py-2.5">
          <p className="truncate font-mono text-[11px] text-ink-muted">
            {SHOWCASE_STACK_SUMMARY}
          </p>
        </CardFooter>

        <span
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="sr-only"
        >
          {announcement}
        </span>
      </Card>
    </div>
  );
}
