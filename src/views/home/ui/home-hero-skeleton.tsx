export interface HomeHeroSkeletonProps {
  label?: string;
}

export function HomeHeroSkeleton({
  label = "Cargando vista principal",
}: Readonly<HomeHeroSkeletonProps>) {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-live="polite"
      data-slot="home-hero-skeleton"
      className="mx-auto flex min-h-0 w-full min-w-0 max-w-7xl flex-1 animate-pulse flex-col justify-center px-4 py-4 sm:px-6 lg:overflow-hidden lg:px-8 lg:py-2"
    >
      <span className="sr-only">{label}</span>

      <div className="grid min-h-0 w-full grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="flex min-w-0 flex-col justify-center space-y-4 lg:col-span-5">
          <div className="h-6 w-44 rounded-full bg-subtle" />

          <div className="space-y-2.5">
            <div className="h-9 w-full max-w-md rounded-control bg-subtle sm:h-10" />
            <div className="h-9 w-4/5 max-w-sm rounded-control bg-subtle sm:h-10" />
          </div>

          <div className="space-y-2">
            <div className="h-4 w-full max-w-lg rounded-control bg-subtle" />
            <div className="h-4 w-5/6 max-w-md rounded-control bg-subtle" />
          </div>

          <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
            <div className="h-(--control-height-lg) w-full rounded-control bg-subtle sm:w-44" />
            <div className="h-(--control-height-lg) w-full rounded-control border border-border-default bg-surface/75 sm:w-48" />
          </div>

          <div className="grid grid-cols-1 gap-3 border-t border-border-default/80 pt-3 sm:grid-cols-3">
            {["components", "tokens", "wcag"].map((key) => (
              <div key={key} className="space-y-1.5">
                <div className="h-5 w-16 rounded-control bg-subtle" />
                <div className="h-3 w-24 rounded-control bg-subtle" />
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div className="grid h-full min-w-0 grid-cols-1 gap-3.5 md:grid-cols-2 xl:-mr-14 xl:grid-cols-[1.08fr_1.04fr_0.84fr]">
            <div className="flex min-h-80 flex-col justify-between rounded-surface border border-border-strong/75 bg-surface/80 p-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="h-4 w-40 rounded-control bg-subtle" />
                  <div className="h-5 w-14 rounded-full bg-subtle" />
                </div>
                <div className="h-3 w-52 rounded-control bg-subtle" />
                <div className="h-control-md w-full rounded-control bg-subtle" />
                <div className="h-9 w-full rounded-control bg-subtle" />
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <div className="h-24 rounded-surface bg-subtle" />
                  <div className="h-24 rounded-surface bg-subtle" />
                </div>
              </div>
              <div className="flex gap-2 pt-4">
                <div className="h-control-sm w-36 rounded-control bg-subtle" />
                <div className="h-control-sm w-24 rounded-control bg-subtle" />
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-3.5">
              <div className="h-44 rounded-surface border border-border-default/80 bg-surface/80 p-5">
                <div className="h-4 w-36 rounded-control bg-subtle" />
                <div className="mt-3 h-control-sm w-full rounded-control bg-subtle" />
                <div className="mt-3 flex justify-between">
                  <div className="h-control-sm w-24 rounded-control bg-subtle" />
                  <div className="h-control-sm w-20 rounded-control bg-subtle" />
                </div>
              </div>
              <div className="min-h-44 flex-1 rounded-surface border border-border-default/80 bg-surface/80 p-5">
                <div className="h-4 w-36 rounded-control bg-subtle" />
                <div className="mt-3 space-y-2">
                  <div className="h-8 w-full rounded-control bg-subtle" />
                  <div className="h-8 w-full rounded-control bg-subtle" />
                  <div className="h-8 w-full rounded-control bg-subtle" />
                </div>
              </div>
            </div>

            <div className="hidden min-w-0 flex-col gap-3.5 xl:flex">
              <div className="h-44 rounded-surface border border-border-default/80 bg-surface/80 p-5">
                <div className="h-4 w-28 rounded-control bg-subtle" />
                <div className="mt-3 h-20 w-full rounded-surface bg-subtle" />
              </div>
              <div className="min-h-44 flex-1 rounded-surface border border-border-default/80 bg-surface/80 p-5">
                <div className="h-4 w-28 rounded-control bg-subtle" />
                <div className="mt-3 h-28 w-full rounded-surface bg-subtle" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
