"use client";

import * as React from "react";

export interface CommandSpotlightViewportProps {
  children: React.ReactNode;
}

export function CommandSpotlightViewport({
  children,
}: Readonly<CommandSpotlightViewportProps>) {
  const mainRef = React.useRef<HTMLElement>(null);
  const gridLayerRef = React.useRef<HTMLDivElement>(null);
  const glowLayerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const mainEl = mainRef.current;
    if (!mainEl) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    let rafId: number | null = null;

    const updateParallax = () => {
      rafId = null;
      const scrollTop = mainEl.scrollTop;

      if (gridLayerRef.current) {
        gridLayerRef.current.style.transform = `translate3d(0, ${Math.round(scrollTop * 0.18)}px, 0)`;
      }
      if (glowLayerRef.current) {
        glowLayerRef.current.style.transform = `translate3d(0, ${Math.round(scrollTop * 0.45)}px, 0)`;
      }
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateParallax);
    };

    mainEl.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      mainEl.removeEventListener("scroll", handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          ref={gridLayerRef}
          className="absolute inset-x-0 -top-24 bottom-0 will-change-transform bg-[linear-gradient(to_right,color-mix(in_oklab,var(--border-default)_42%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--border-default)_42%,transparent)_1px,transparent_1px)] bg-size-[44px_44px] mask-[radial-gradient(ellipse_78%_58%_at_50%_18%,black_25%,transparent_100%)]"
        />

        <div
          ref={glowLayerRef}
          className="absolute inset-x-0 -top-32 bottom-0 will-change-transform"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-6%,color-mix(in_oklab,var(--accent-brand)_22%,transparent),transparent)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_32%,color-mix(in_oklab,var(--accent-brand)_14%,transparent),transparent_52%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_520px_at_30%_78%,color-mix(in_oklab,var(--accent-brand)_11%,transparent),transparent)]" />
        </div>
      </div>

      <main
        ref={mainRef}
        id="main-content"
        tabIndex={-1}
        className="relative z-10 min-h-0 flex-1 overflow-y-auto overscroll-y-contain pt-16 focus:outline-none"
      >
        {children}
      </main>
    </>
  );
}
