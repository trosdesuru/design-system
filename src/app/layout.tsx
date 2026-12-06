import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Design System · Registry",
  description:
    "Sistema de diseño modular gobernado por tokens CSS y distribuido mediante shadcn registry.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="bg-canvas text-ink-primary antialiased">{children}</body>
    </html>
  );
}
