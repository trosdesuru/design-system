"use client";

import * as React from "react";
import { IconCheck, IconChevronDown, IconUserPlus } from "@tabler/icons-react";
import { Badge } from "@/registry/atoms/badge/badge";
import { Button } from "@/registry/atoms/button/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/molecules/card/card";
import { FormField } from "@/registry/molecules/form-field/form-field";
import {
  DataTable,
  type ColumnDef,
} from "@/registry/organisms/data-table/data-table";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/organisms/popover/popover";
import { getDictionary, type Locale } from "@/shared/i18n";

interface RegistryArtifactRow {
  id: string;
  artifact: string;
  tier: string;
  status: string;
}

const ARTIFACT_ROWS: readonly RegistryArtifactRow[] = [
  { id: "btn", artifact: "button", tier: "Atom", status: "WCAG AA" },
  { id: "tbl", artifact: "data-table", tier: "Organism", status: "WCAG AA" },
  {
    id: "shl",
    artifact: "dashboard-shell",
    tier: "Template",
    status: "WCAG AA",
  },
];

export function HeroShowcaseMiddleColumn({
  locale,
}: Readonly<{ locale: Locale }>) {
  const isEn = locale === "en";
  const dict = getDictionary(locale);

  const [email, setEmail] = React.useState("clara@suruestudio.com");
  const [role, setRole] = React.useState<"Owner" | "Maintainer" | "Reviewer">(
    "Maintainer",
  );
  const [invited, setInvited] = React.useState(false);

  const emailError =
    email.trim().length > 0 && !email.includes("@")
      ? isEn
        ? "Enter a valid email address."
        : "Introduce un correo electrónico válido."
      : undefined;

  const columns = React.useMemo<ColumnDef<RegistryArtifactRow>[]>(
    () => [
      {
        id: "artifact",
        header: isEn ? "Artifact" : "Artefacto",
        accessorKey: "artifact",
      },
      {
        id: "tier",
        header: isEn ? "Tier" : "Nivel",
        accessorKey: "tier",
      },
      {
        id: "status",
        header: isEn ? "Audit" : "Auditoría",
        accessorKey: "status",
      },
    ],
    [isEn],
  );

  const handleInvite = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim() || emailError) return;
    setInvited(true);
  };

  return (
    <div className="flex min-w-0 flex-col gap-3.5">
      <Card className="min-w-0 border-border-default/80 bg-surface/80 shadow-md ring-1 ring-inset ring-ink-primary/5 backdrop-blur-xl">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center justify-between gap-2 text-sm">
            <span>{isEn ? "Access governance" : "Gobernanza de acceso"}</span>
            <Badge variant="neutral" className="font-mono text-[10px]">
              FormField + Popover
            </Badge>
          </CardTitle>
          <CardDescription className="truncate text-xs">
            {isEn
              ? "Accessible validation and role popover."
              : "Validación accesible y popover de permisos."}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleInvite} className="space-y-2.5" noValidate>
            <FormField
              id={`showcase-form-field-${locale}`}
              type="email"
              label={isEn ? "Reviewer email" : "Correo del revisor"}
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (invited) setInvited(false);
              }}
              error={emailError}
              description={
                isEn
                  ? "Linked label, hint and aria-invalid."
                  : "Etiqueta, ayuda y aria-invalid vinculados."
              }
              className="h-control-sm bg-canvas/80 text-xs"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
              <Popover>
                <PopoverTrigger asChild>
                  <Button type="button" variant="outline" size="sm">
                    <span>{role}</span>
                    <IconChevronDown className="size-3.5" aria-hidden="true" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="start" className="w-52 p-2">
                  <p className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    {isEn ? "Select role" : "Seleccionar rol"}
                  </p>
                  <div className="mt-1 space-y-1">
                    {(["Owner", "Maintainer", "Reviewer"] as const).map(
                      (item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setRole(item)}
                          className="flex w-full items-center justify-between rounded-control px-2 py-1.5 text-left text-xs text-ink-primary transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
                        >
                          <span>{item}</span>
                          {role === item && (
                            <IconCheck
                              className="size-3.5 text-accent-brand"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      ),
                    )}
                  </div>
                </PopoverContent>
              </Popover>

              <div className="flex items-center gap-2">
                {invited && (
                  <Badge variant="success" className="text-[10px]">
                    {isEn ? "Sent" : "Enviado"}
                  </Badge>
                )}
                <Button type="submit" size="sm">
                  <IconUserPlus className="size-3.5" aria-hidden="true" />
                  <span>{isEn ? "Invite" : "Invitar"}</span>
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="min-w-0 flex-1 border-border-default/80 bg-surface/80 shadow-md ring-1 ring-inset ring-ink-primary/5 backdrop-blur-xl">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center justify-between gap-2 text-sm">
            <span>
              {isEn ? "Registry artifacts" : "Artefactos del registry"}
            </span>
            <Badge variant="neutral" className="font-mono text-[10px]">
              DataTable
            </Badge>
          </CardTitle>
          <CardDescription className="truncate text-xs">
            {isEn
              ? "Sortable typed columns with pagination."
              : "Columnas tipadas ordenables con paginación."}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <DataTable
            data={[...ARTIFACT_ROWS]}
            columns={columns}
            getRowId={(row) => row.id}
            pageSize={3}
            labels={dict.dataTable}
            className="space-y-2"
          />
        </CardContent>
      </Card>
    </div>
  );
}
