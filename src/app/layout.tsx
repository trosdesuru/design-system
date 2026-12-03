import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { COMPONENT_CATALOG } from "@/docs/catalog";
import { ThemeToggle } from "@/docs/theme-toggle";

export const metadata: Metadata = {
  title: "Design System & Component Registry",
  description:
    "Librería atómica escalable y registry compatible con shadcn CLI",
};

const THEME_INIT_SCRIPT = `
  (function() {
    try {
      var saved = localStorage.getItem("ds-theme") || "system";
      var systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (saved === "dark" || (saved === "system" && systemDark)) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const atoms = COMPONENT_CATALOG.filter((c) => c.level === "atom");
  const molecules = COMPONENT_CATALOG.filter((c) => c.level === "molecule");
  const organisms = COMPONENT_CATALOG.filter((c) => c.level === "organism");
  const templates = COMPONENT_CATALOG.filter((c) => c.level === "template");

  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-canvas text-ink-primary">
        <div className="flex min-h-screen">
          {/* Barra lateral de navegación */}
          <aside className="flex w-64 shrink-0 flex-col justify-between border-r border-border-default bg-surface p-6">
            <div className="space-y-6">
              <div>
                <Link href="/" className="text-base font-bold tracking-tight">
                  MI DESIGN SYSTEM
                </Link>
                <p className="mt-1 text-xs text-ink-secondary">
                  v0.2.0 · Atomic Registry
                </p>
              </div>

              <nav className="space-y-5 text-sm">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Fundamentos
                  </p>
                  <Link
                    href="/"
                    className="block rounded-control px-2.5 py-1.5 text-ink-secondary hover:bg-subtle hover:text-ink-primary"
                  >
                    Introducción y Registry
                  </Link>
                  <Link
                    href="/tokens"
                    className="block rounded-control px-2.5 py-1.5 text-ink-secondary hover:bg-subtle hover:text-ink-primary"
                  >
                    Design Tokens
                  </Link>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Átomos ({atoms.length})
                  </p>
                  {atoms.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/components/${item.slug}`}
                      className="block rounded-control px-2.5 py-1.5 text-ink-secondary hover:bg-subtle hover:text-ink-primary"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Moléculas ({molecules.length})
                  </p>
                  {molecules.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/components/${item.slug}`}
                      className="block rounded-control px-2.5 py-1.5 text-ink-secondary hover:bg-subtle hover:text-ink-primary"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Organismos ({organisms.length})
                  </p>
                  {organisms.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/components/${item.slug}`}
                      className="block rounded-control px-2.5 py-1.5 text-ink-secondary hover:bg-subtle hover:text-ink-primary"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Templates ({templates.length})
                  </p>
                  {templates.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/components/${item.slug}`}
                      className="block rounded-control px-2.5 py-1.5 text-ink-secondary hover:bg-subtle hover:text-ink-primary"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </nav>
            </div>

            <div className="border-t border-border-default pt-6">
              <ThemeToggle />
            </div>
          </aside>

          {/* Área principal de contenido */}
          <main className="min-w-0 flex-1 p-8 md:p-12 max-w-5xl">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
