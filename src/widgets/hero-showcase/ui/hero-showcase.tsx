"use client";

import * as React from "react";
import {
  IconActivity,
  IconCheck,
  IconRocket,
  IconShieldCheck,
} from "@tabler/icons-react";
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
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/organisms/dialog/dialog";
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

type EnvironmentId = "production" | "staging" | "preview";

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
  const [releaseId, setReleaseId] = React.useState<string>("release-2026.12");
  const [dialogOpen, setDialogOpen] = React.useState<boolean>(false);
  const [announcement, setAnnouncement] = React.useState<string>("");

  const environmentLabels: Record<EnvironmentId, string> = {
    production: dict.envProduction,
    staging: dict.envStaging,
    preview: dict.envPreview,
  };

  const latencyByEnv: Record<EnvironmentId, string> = {
    production: "18 ms",
    staging: "24 ms",
    preview: "31 ms",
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
    setReleaseId("release-2026.12");
    setActiveTab("overview");
  };

  const handleConfirmDeployment = () => {
    setDialogOpen(false);
    setAnnouncement(
      formatMessage(dict.announcedConfirmed, {
        release: releaseId || "release-2026.12",
        env: environmentLabels[environment],
      }),
    );
  };

  const selectId = `hero-env-select-${locale}`;
  const inputId = `hero-release-input-${locale}`;

  return (
    <div>
      <h2 className="sr-only">{dict.windowTitle}</h2>
      <Card
        data-slot="hero-showcase"
        className="border-border-strong/80 bg-surface shadow-sm"
      >
        <CardHeader className="flex flex-row items-center justify-between gap-3 border-b border-border-default pb-3.5">
          <div className="flex items-center gap-2 min-w-0">
            <span aria-hidden="true" className="flex items-center gap-1.5">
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

        <CardContent className="space-y-5 pt-5">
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
            <TabsList className="w-full">
              <TabsTrigger value="overview" className="flex-1">
                {dict.tabOverview}
              </TabsTrigger>
              <TabsTrigger value="controls" className="flex-1">
                {dict.tabControls}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-4 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <StatCard
                  title={dict.kpiLatencyTitle}
                  value={latencyByEnv[environment]}
                  description={dict.kpiLatencyDesc}
                  icon={<IconActivity className="size-4 text-accent-brand" />}
                />
                <StatCard
                  title={dict.kpiA11yTitle}
                  value="100%"
                  description={dict.kpiA11yDesc}
                  icon={
                    <IconShieldCheck className="size-4 text-status-success" />
                  }
                />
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

          <div className="flex flex-wrap items-center justify-between gap-2">
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button type="button" size="sm">
                  <IconRocket className="size-4" aria-hidden="true" />
                  <span>{dict.openDialogButton}</span>
                </Button>
              </DialogTrigger>

              <DialogContent closeLabel={dict.dialogCloseLabel}>
                <DialogHeader>
                  <DialogTitle>{dict.dialogTitle}</DialogTitle>
                  <DialogDescription>
                    {dict.dialogDescription}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-2 rounded-control border border-border-default bg-surface p-3 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-ink-secondary">
                      {dict.dialogEnvironmentLabel}:
                    </span>
                    <span className="font-mono font-medium text-ink-primary">
                      {environmentLabels[environment]}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-ink-secondary">
                      {dict.dialogReleaseLabel}:
                    </span>
                    <span className="font-mono font-medium text-accent-brand">
                      {releaseId || "release-2026.12"}
                    </span>
                  </div>
                </div>

                <DialogFooter>
                  <DialogClose asChild>
                    <Button type="button" variant="outline">
                      {dict.dialogCloseLabel}
                    </Button>
                  </DialogClose>
                  <Button type="button" onClick={handleConfirmDeployment}>
                    <IconCheck className="size-4" aria-hidden="true" />
                    <span>{dict.dialogConfirmButton}</span>
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleReset}
            >
              {dict.resetButton}
            </Button>
          </div>
        </CardContent>

        <CardFooter className="border-t border-border-default bg-canvas/60 py-2.5">
          <p className="truncate font-mono text-[11px] text-ink-muted">
            Tabs · Select · StatCard · Input · Button · Badge · Dialog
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
