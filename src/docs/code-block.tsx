"use client";

import * as React from "react";
import { IconCheck, IconCopy } from "@tabler/icons-react";
import { cn } from "@/registry/lib/cn";
import { Button } from "@/registry/atoms/button/button";

export interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  className?: string;
}

export function CodeBlock({
  code,
  language = "tsx",
  title,
  className,
}: Readonly<CodeBlockProps>) {
  const [copied, setCopied] = React.useState(false);
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      data-slot="code-block"
      className={cn(
        "overflow-hidden rounded-surface border border-border-default bg-surface",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-border-default bg-subtle/60 px-4 py-2">
        <span className="font-mono text-xs font-medium text-ink-secondary">
          {title ?? language}
        </span>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          aria-label={
            copied ? "Código copiado" : "Copiar código al portapapeles"
          }
          className="h-7 px-2.5 text-xs"
        >
          {copied ? (
            <>
              <IconCheck className="size-3.5 text-status-success" />
              <span className="text-status-success">Copiado</span>
            </>
          ) : (
            <>
              <IconCopy className="size-3.5" />
              <span>Copiar</span>
            </>
          )}
        </Button>
      </div>

      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-ink-primary">
        <code>{code}</code>
      </pre>
    </div>
  );
}
