"use client";

import * as React from "react";
import { IconAlertCircle, IconCheck, IconCopy } from "@tabler/icons-react";
import { Button } from "@/registry/atoms/button/button";
import { DEFAULT_LOCALE, getDictionary, type Locale } from "@/shared/i18n";
import { telemetry } from "@/shared/lib/telemetry";

export interface CopyButtonProps {
  value: string;
  label?: string;
  locale?: Locale;
  className?: string;
}

type CopyStatus = "idle" | "copied" | "error";

export function CopyButton({
  value,
  label,
  locale = DEFAULT_LOCALE,
  className,
}: Readonly<CopyButtonProps>) {
  const [status, setStatus] = React.useState<CopyStatus>("idle");
  const dict = getDictionary(locale).copyButton;
  const resolvedAriaLabel = label ?? dict.defaultAriaLabel;

  React.useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [status]);

  const handleCopy = async () => {
    if (
      typeof navigator === "undefined" ||
      !navigator.clipboard ||
      typeof navigator.clipboard.writeText !== "function"
    ) {
      setStatus("error");
      telemetry.error("API navigator.clipboard no disponible en este entorno", {
        component: "CopyButton",
        action: "clipboard.writeText",
        metadata: { label: resolvedAriaLabel },
      });
      return;
    }

    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch (error) {
      setStatus("error");
      telemetry.error("Error al escribir en el portapapeles", {
        component: "CopyButton",
        action: "clipboard.writeText",
        metadata: { label: resolvedAriaLabel, snippetLength: value.length },
        error,
      });
    }
  };

  let liveAnnouncement = "";
  if (status === "copied") {
    liveAnnouncement = dict.announcedCopied;
  } else if (status === "error") {
    liveAnnouncement = dict.announcedError;
  }

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        aria-label={resolvedAriaLabel}
        onClick={handleCopy}
        className={className}
      >
        {status === "copied" && (
          <>
            <IconCheck
              className="size-3.5 text-status-success"
              aria-hidden="true"
            />
            <span>{dict.copied}</span>
          </>
        )}
        {status === "error" && (
          <>
            <IconAlertCircle
              className="size-3.5 text-status-danger"
              aria-hidden="true"
            />
            <span>{dict.copyError}</span>
          </>
        )}
        {status === "idle" && (
          <>
            <IconCopy className="size-3.5" aria-hidden="true" />
            <span>{dict.copy}</span>
          </>
        )}
      </Button>

      <span
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {liveAnnouncement}
      </span>
    </>
  );
}
