"use client";

import * as React from "react";
import { IconRotate2 } from "@tabler/icons-react";
import { Badge } from "@/registry/atoms/badge/badge";
import { Button } from "@/registry/atoms/button/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/registry/molecules/card/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/organisms/tabs/tabs";
import { DEFAULT_LOCALE, formatMessage, type Locale } from "@/shared/i18n";
import { getTokenStudioCopy } from "../model/token-studio.i18n";
import { useTokenStudio } from "../model/use-token-studio";
import { ComponentLevelPanel } from "./component-level-panel";
import { FigmaSyncPanel } from "./figma-sync-panel";
import { PrimitiveCreateForm } from "./primitive-create-form";
import { PrimitiveTokenCard } from "./primitive-token-card";
import { SemanticLevelPanel } from "./semantic-level-panel";

export interface TokenStudioProps {
  locale?: Locale;
}

export function TokenStudio({
  locale = DEFAULT_LOCALE,
}: Readonly<TokenStudioProps>) {
  const copy = getTokenStudioCopy(locale);
  const {
    state,
    blockedDeleteId,
    getDependentSemanticVars,
    createPrimitive,
    updatePrimitiveHex,
    renamePrimitive,
    deletePrimitive,
    updateSemanticRef,
    replaceState,
    resetToBaseline,
  } = useTokenStudio();

  const [announcement, setAnnouncement] = React.useState("");

  const handleReset = () => {
    resetToBaseline();
    setAnnouncement(copy.resetDoneAnnouncement);
  };

  return (
    <Card
      data-slot="token-studio"
      className="min-w-0 overflow-hidden border-border-strong/80"
    >
      <CardHeader className="flex flex-col gap-3 border-b border-border-default sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="brand">
              {formatMessage(copy.primitivesCountLabel, {
                count: String(state.primitives.length),
              })}
            </Badge>
            <Badge variant="neutral">
              {formatMessage(copy.semanticsCountLabel, {
                count: String(state.semantics.length),
              })}
            </Badge>
            <Badge variant="neutral">
              {formatMessage(copy.componentsCountLabel, {
                count: String(state.components.length),
              })}
            </Badge>
          </div>
          <h2
            data-slot="card-title"
            className="text-lg font-semibold leading-none tracking-tight"
          >
            {copy.studioTitle}
          </h2>
          <CardDescription>{copy.studioSubtitle}</CardDescription>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleReset}
          className="shrink-0 self-start"
        >
          <IconRotate2 className="size-3.5" aria-hidden="true" />
          <span>{copy.resetButton}</span>
        </Button>
      </CardHeader>

      <CardContent className="min-w-0 pt-5">
        <Tabs defaultValue="primitives">
          <TabsList className="grid h-auto w-full grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-4">
            <TabsTrigger value="primitives" className="min-w-0 truncate">
              {copy.tabPrimitives}
            </TabsTrigger>
            <TabsTrigger value="semantics" className="min-w-0 truncate">
              {copy.tabSemantics}
            </TabsTrigger>
            <TabsTrigger value="components" className="min-w-0 truncate">
              {copy.tabComponents}
            </TabsTrigger>
            <TabsTrigger value="sync" className="min-w-0 truncate">
              {copy.tabSync}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="primitives" className="mt-4 space-y-4">
            <PrimitiveCreateForm copy={copy} onCreate={createPrimitive} />
            <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {state.primitives.map((prim) => (
                <PrimitiveTokenCard
                  key={prim.id}
                  token={prim}
                  dependentVars={getDependentSemanticVars(prim.id)}
                  isDeleteBlocked={blockedDeleteId === prim.id}
                  copy={copy}
                  onUpdateHex={updatePrimitiveHex}
                  onRename={renamePrimitive}
                  onDelete={deletePrimitive}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="semantics" className="mt-4">
            <SemanticLevelPanel
              locale={locale}
              primitives={state.primitives}
              semantics={state.semantics}
              copy={copy}
              onUpdateSemanticRef={updateSemanticRef}
            />
          </TabsContent>

          <TabsContent value="components" className="mt-4">
            <ComponentLevelPanel
              locale={locale}
              components={state.components}
              copy={copy}
            />
          </TabsContent>

          <TabsContent value="sync" className="mt-4">
            <FigmaSyncPanel
              locale={locale}
              state={state}
              copy={copy}
              onApplyImport={replaceState}
            />
          </TabsContent>
        </Tabs>

        <span role="status" aria-live="polite" className="sr-only">
          {announcement}
        </span>
      </CardContent>
    </Card>
  );
}
