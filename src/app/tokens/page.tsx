import { DEFAULT_LOCALE } from "@/shared/i18n";
import { TokensView } from "@/views/tokens/ui/tokens-view";
import { DocsShell } from "@/widgets/docs-shell/ui/docs-shell";

export default function TokensPage() {
  return (
    <DocsShell locale={DEFAULT_LOCALE}>
      <TokensView locale={DEFAULT_LOCALE} />
    </DocsShell>
  );
}