import { SITE_CONFIG } from "@/shared/config/env";
import { getDictionary, type Locale } from "@/shared/i18n";
import { StackIconStrip } from "@/shared/ui/stack-icons/stack-icons";

export interface DocsFooterProps {
  locale: Locale;
}

export function DocsFooter({ locale }: Readonly<DocsFooterProps>) {
  const dict = getDictionary(locale);

  return (
    <footer
      data-slot="docs-footer"
      className="min-w-0 border-t border-border-default pt-6 pb-2"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 space-y-1">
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
