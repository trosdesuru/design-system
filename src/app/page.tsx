import Link from "next/link";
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
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <Badge variant="brand">Fase 1 Completada</Badge>
        <h1 className="text-3xl font-bold tracking-tight">
          Sistema de Diseño Atómico
        </h1>
        <p className="text-base text-ink-secondary max-w-2xl">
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
            Añade el namespace en el archivo components.json del proyecto
            consumidor:
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <pre className="overflow-x-auto rounded-control border border-border-default bg-canvas p-4 text-xs">
            {`{
  "registries": {
    "@mi-ds": "http://localhost:3000/r/{name}.json"
  }
}`}
          </pre>
          <div className="flex gap-3">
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
