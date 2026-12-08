"use client";

import { IconActivity, IconShieldCheck } from "@tabler/icons-react";
import { Input } from "@/registry/atoms/input/input";
import { Label } from "@/registry/atoms/label/label";
import { StatCard } from "@/registry/molecules/stat-card/stat-card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/organisms/tabs/tabs";
import {
  LATENCY_BY_ENV,
  type EnvironmentId,
} from "../model/hero-showcase.data";

export interface HeroShowcaseTabsProps {
  activeTab: string;
  onTabChange: (nextTab: string) => void;
  environment: EnvironmentId;
  releaseId: string;
  onReleaseIdChange: (nextId: string) => void;
  inputId: string;
  copy: {
    tabOverview: string;
    tabControls: string;
    kpiLatencyTitle: string;
    kpiLatencyDesc: string;
    kpiA11yTitle: string;
    kpiA11yDesc: string;
    inputLabel: string;
    inputPlaceholder: string;
  };
}

export function HeroShowcaseTabs({
  activeTab,
  onTabChange,
  environment,
  releaseId,
  onReleaseIdChange,
  inputId,
  copy,
}: Readonly<HeroShowcaseTabsProps>) {
  return (
    <Tabs value={activeTab} onValueChange={onTabChange}>
      <TabsList className="grid w-full grid-cols-2 bg-canvas/70">
        <TabsTrigger value="overview" className="min-w-0 truncate">
          {copy.tabOverview}
        </TabsTrigger>
        <TabsTrigger value="controls" className="min-w-0 truncate">
          {copy.tabControls}
        </TabsTrigger>
      </TabsList>

      <TabsContent value="overview" className="mt-3">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="min-w-0">
            <StatCard
              title={copy.kpiLatencyTitle}
              value={LATENCY_BY_ENV[environment]}
              description={copy.kpiLatencyDesc}
              icon={<IconActivity className="size-4 text-accent-brand" />}
              className="border-border-default/80 bg-canvas/65 backdrop-blur-md"
            />
          </div>
          <div className="min-w-0">
            <StatCard
              title={copy.kpiA11yTitle}
              value="100%"
              description={copy.kpiA11yDesc}
              icon={<IconShieldCheck className="size-4 text-status-success" />}
              className="border-border-default/80 bg-canvas/65 backdrop-blur-md"
            />
          </div>
        </div>
      </TabsContent>

      <TabsContent value="controls" className="mt-3">
        <div className="space-y-1.5 rounded-control border border-border-default/80 bg-canvas/60 p-3 backdrop-blur-md">
          <Label htmlFor={inputId}>{copy.inputLabel}</Label>
          <Input
            id={inputId}
            value={releaseId}
            onChange={(event) => onReleaseIdChange(event.target.value)}
            placeholder={copy.inputPlaceholder}
          />
        </div>
      </TabsContent>
    </Tabs>
  );
}
