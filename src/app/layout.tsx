import type { Metadata } from "next";
import "@/registry/tokens/theme.css";
import "./globals.css";
import { DocsShell } from "@/widgets/docs-shell/ui/docs-shell";

export const metadata: Metadata = {
  title: "trosdesuru Design System (@mi-ds)",
  description:
    "Sistema de diseño modular gobernado por tokens CSS y distribuido mediante shadcn registry.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="bg-canvas text-ink-primary antialiased">
        <DocsShell>{children}</DocsShell>
      </body>
    </html>
  );
}
