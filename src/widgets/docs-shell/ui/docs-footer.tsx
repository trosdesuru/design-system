import { cn } from "@/registry/lib/cn";
import { SITE_CONFIG } from "@/shared/config/env";
import { getDictionary, type Locale } from "@/shared/i18n";
import {
  LinkedInIcon,
  StackIconStrip,
} from "@/shared/ui/stack-icons/stack-icons";

export interface DocsFooterProps {
  locale: Locale;
  fullBleed?: boolean;
  className?: string;
}

export function DocsFooter({
  locale,
  fullBleed = false,
  className,
}: Readonly<DocsFooterProps>) {
  const dict = getDictionary(locale);

  return (
    <footer
      data-slot="docs-footer"
      className={cn(
        "min-w-0 border-t border-border-default",
        fullBleed ? "w-full shrink-0 px-4 pt-4 pb-3 sm:px-6" : "pt-6 pb-2",
        className,
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SITE_CONFIG.brandLogoPath}
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
              className="size-5 shrink-0 rounded-xs"
            />
            <span className="text-sm font-semibold tracking-tight text-ink-primary">
              {SITE_CONFIG.name}
            </span>
            <span className="font-mono text-xs text-ink-muted">
              · {SITE_CONFIG.domain}
            </span>
          </div>

          <p className="text-xs text-ink-secondary">
            {dict.shell.footerTagline}
          </p>

          <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-xs text-ink-secondary">
            <span>
              {dict.shell.footerCreatedBy}{" "}
              <strong className="font-medium text-ink-primary">
                {SITE_CONFIG.author.name}
              </strong>
            </span>
            <a
              href={SITE_CONFIG.author.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn · Eduard Hernández"
              aria-label={dict.shell.authorLinkedInAriaLabel}
              className="group inline-flex size-7 items-center justify-center rounded-control border border-transparent text-ink-secondary transition-colors hover:border-border-default hover:bg-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
            >
              <LinkedInIcon className="size-3.5" />
            </a>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-1.5 sm:items-end">
          <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            {dict.shell.footerBuiltWith}
          </span>
          <StackIconStrip ariaLabel={dict.shell.stackAriaLabel} />
        </div>
      </div>
    </footer>
  );
}
