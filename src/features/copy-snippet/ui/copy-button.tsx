"use client";

import * as React from "react";
import { IconCheck, IconCopy } from "@tabler/icons-react";
import { Button } from "@/registry/atoms/button/button";

export interface CopyButtonProps {
  value: string;
  label?: string;
  className?: string;
}

export function CopyButton({
  value,
  label = "Copiar código",
  className,
}: Readonly<CopyButtonProps>) {
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      aria-label={label}
      onClick={handleCopy}
      className={className}
    >
      {copied ? (
        <>
          <IconCheck className="size-3.5 text-status-success" />
          <span>Copiado</span>
        </>
      ) : (
        <>
          <IconCopy className="size-3.5" />
          <span>Copiar</span>
        </>
      )}
    </Button>
  );
}
