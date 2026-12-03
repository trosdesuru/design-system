import * as React from "react";
import {
  IconTrendingUp,
  IconTrendingDown,
  IconMinus,
} from "@tabler/icons-react";
import { cn } from "@/registry/lib/cn";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/registry/molecules/card/card";
import { Badge } from "@/registry/atoms/badge/badge";

export type TrendDirection = "up" | "down" | "neutral";

export interface StatTrend {
  value: string;
  direction: TrendDirection;
  label?: string;
}

export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: StatTrend;
  description?: string;
}

const TREND_CONFIG: Record<
  TrendDirection,
  {
    variant: "success" | "danger" | "neutral";
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  up: { variant: "success", Icon: IconTrendingUp },
  down: { variant: "danger", Icon: IconTrendingDown },
  neutral: { variant: "neutral", Icon: IconMinus },
};

export function StatCard({
  title,
  value,
  icon,
  trend,
  description,
  className,
  ...props
}: Readonly<StatCardProps>) {
  const trendMeta = trend ? TREND_CONFIG[trend.direction] : null;
  const TrendIcon = trendMeta?.Icon;

  return (
    <Card
      data-slot="stat-card"
      className={cn("flex flex-col justify-between", className)}
      {...props}
    >
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-ink-secondary">
          {title}
        </CardTitle>
        {icon && (
          <span
            data-slot="stat-card-icon"
            className="flex size-8 items-center justify-center rounded-control bg-subtle text-ink-secondary"
          >
            {icon}
          </span>
        )}
      </CardHeader>

      <CardContent className="space-y-2">
        <div
          data-slot="stat-card-value"
          className="text-2xl font-bold tracking-tight text-ink-primary"
        >
          {value}
        </div>

        {(trend || description) && (
          <div
            data-slot="stat-card-footer"
            className="flex flex-wrap items-center gap-2 text-xs text-ink-secondary"
          >
            {trend && trendMeta && TrendIcon && (
              <Badge variant={trendMeta.variant}>
                <TrendIcon className="size-3.5" />
                <span>{trend.value}</span>
              </Badge>
            )}
            <span>{trend?.label ?? description}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
