export interface DocsContentSkeletonProps {
  label?: string;
}

export function DocsContentSkeleton({
  label = "Cargando contenido",
}: Readonly<DocsContentSkeletonProps>) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-live="polite"
      data-slot="docs-content-skeleton"
      className="min-w-0 animate-pulse space-y-8"
    >
      <span className="sr-only">{label}</span>

      <div className="space-y-3">
        <div className="h-6 w-36 rounded-full bg-subtle" />
        <div className="h-8 w-2/3 max-w-md rounded-control bg-subtle" />
        <div className="space-y-2 pt-1">
          <div className="h-4 w-full max-w-2xl rounded-control bg-subtle" />
          <div className="h-4 w-4/5 max-w-xl rounded-control bg-subtle" />
        </div>
      </div>

      <div className="space-y-4 rounded-surface border border-border-default bg-surface p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="h-5 w-44 rounded-control bg-subtle" />
          <div className="h-8 w-24 rounded-control bg-subtle" />
        </div>
        <div className="h-56 w-full rounded-surface bg-subtle" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="h-32 rounded-surface border border-border-default bg-surface p-5">
          <div className="h-4 w-28 rounded-control bg-subtle" />
          <div className="mt-3 h-3 w-full rounded-control bg-subtle" />
          <div className="mt-2 h-3 w-3/4 rounded-control bg-subtle" />
        </div>
        <div className="h-32 rounded-surface border border-border-default bg-surface p-5">
          <div className="h-4 w-32 rounded-control bg-subtle" />
          <div className="mt-3 h-3 w-full rounded-control bg-subtle" />
          <div className="mt-2 h-3 w-2/3 rounded-control bg-subtle" />
        </div>
      </div>
    </div>
  );
}
