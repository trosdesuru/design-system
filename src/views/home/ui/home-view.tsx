import * as React from "react";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { SITE_URL } from "@/shared/config/env";
import {
  CATEGORY_LABELS,
  getComponentsByCategory,
  type ComponentCategory,
} from "@/entities/component";
import { CopyButton } from "@/features/copy-snippet/ui/copy-button";
import { Badge } from "@/registry/atoms/badge/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/molecules/card/card";

const INSTALL_THEME_CMD = `npx shadcn@latest add ${SITE_URL}/r/theme.json`;
const ORDERED_CATEGORIES: readonly ComponentCategory[] = [
  "atoms",
  "molecules",
  "organisms",
  "templates",
];

export function HomeView() {
  const grouped = getComponentsByCategory();

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <Badge variant="neutral">Single Source of Truth</Badge>
        <h1 className="text-3xl font-bold tracking-tight text-ink-primary">
          trosdesuru Design System
        </h1>
        <p className="max-w-2xl text-base text-ink-secondary">
          Sistema de diseño modular gobernado por tokens CSS de 3 niveles en
          Tailwind v4 y distribuido mediante registry compatible con shadcn CLI.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Instalación rápida de tokens</CardTitle>
          <CardDescription>
            Incorpora la paleta semántica (Light/Dark) y la geometría base en
            cualquier aplicación consumidora.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <code className="overflow-x-auto rounded-control border border-border-default bg-canvas px-3 py-2 font-mono text-xs text-ink-primary">
            {INSTALL_THEME_CMD}
          </code>
          <CopyButton value={INSTALL_THEME_CMD} label="Copiar comando CLI" />
        </CardContent>
      </Card>

      <section className="grid gap-4 sm:grid-cols-2">
        {ORDERED_CATEGORIES.map((category) => {
          const items = grouped[category];
          return (
            <Card key={category}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{CATEGORY_LABELS[category]}</CardTitle>
                  <Badge variant="neutral">{items.length}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                {items.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/components/${item.slug}`}
                    className="flex items-center justify-between rounded-control px-2.5 py-1.5 text-sm text-ink-secondary transition-colors hover:bg-subtle hover:text-ink-primary"
                  >
                    <span className="font-medium">{item.name}</span>
                    <IconArrowRight className="size-3.5" />
                  </Link>
                ))}
              </CardContent>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
