import Link from "next/link";
import { SITE_URL } from "@/docs/catalog";
import { CodeBlock } from "@/docs/code-block";
import { Badge } from "@/registry/atoms/badge/badge";
import { Button } from "@/registry/atoms/button/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/registry/molecules/card/card";

export default function HomePage() {
  const registryConfig = `{
  "registries": {
    "@mi-ds": "${SITE_URL}/r/{name}.json"
  }
}`;

  const quickInstallCommand = `npx shadcn@latest add @mi-ds/theme @mi-ds/button @mi-ds/dashboard-shell`;

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <Badge variant="brand">Atomic Registry</Badge>
        <h1 className="text-3xl font-bold tracking-tight">
          Sistema de Diseño Atómico
        </h1>
        <p className="max-w-2xl text-base text-ink-secondary">
          Fuente única de verdad para el Dashboard y futuros productos. Todos
          los componentes están gobernados por tokens semánticos en 3 niveles y
          se distribuyen mediante un registry compatible con la CLI de shadcn.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            Cómo consumir este Design System desde el Dashboard
          </CardTitle>
          <CardDescription>
            1. Registra el namespace en el archivo components.json del proyecto
            consumidor:
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <CodeBlock
            title="components.json"
            language="json"
            code={registryConfig}
          />

          <div className="space-y-2">
            <p className="text-sm text-ink-secondary">
              2. Instala los tokens base y cualquier componente directamente
              desde la terminal:
            </p>
            <CodeBlock
              title="Terminal"
              language="bash"
              code={quickInstallCommand}
            />
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/tokens">
              <Button variant="primary">Explorar Tokens</Button>
            </Link>
            <Link href="/components/button">
              <Button variant="outline">Ver Componentes</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
