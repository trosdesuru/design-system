import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/registry/molecules/card/card";

const SEMANTIC_TOKENS = [
  {
    name: "--bg-canvas",
    className: "bg-canvas",
    desc: "Fondo principal de aplicación",
  },
  {
    name: "--bg-surface",
    className: "bg-surface",
    desc: "Tarjetas y paneles elevados",
  },
  {
    name: "--bg-subtle",
    className: "bg-subtle",
    desc: "Estados hover y fondos secundarios",
  },
  {
    name: "--accent-primary",
    className: "bg-accent-primary",
    desc: "Acción principal de alto contraste",
  },
  {
    name: "--accent-brand",
    className: "bg-accent-brand",
    desc: "Color de marca y foco activo",
  },
  {
    name: "--status-success",
    className: "bg-status-success",
    desc: "Operación completada / activo",
  },
  {
    name: "--status-warning",
    className: "bg-status-warning",
    desc: "Alerta preventiva / pendiente",
  },
  {
    name: "--status-danger",
    className: "bg-status-danger",
    desc: "Error crítico / acción destructiva",
  },
];

export default function TokensPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Design Tokens</h1>
        <p className="text-sm text-ink-secondary mt-1">
          Alterna el interruptor de tema en la barra lateral para verificar cómo
          mutan todos los tokens semánticos en tiempo real.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {SEMANTIC_TOKENS.map((token) => (
          <Card key={token.name}>
            <CardHeader className="pb-3">
              <CardTitle className="font-mono text-sm">{token.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <div
                className={`size-12 shrink-0 rounded-control border border-border-default ${token.className}`}
              />
              <p className="text-xs text-ink-secondary">{token.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
