"use client";

import * as React from "react";
import { cn } from "@/registry/lib/cn";

export interface GlassSpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  staggerIndex?: number;
}

export function GlassSpotlightCard({
  staggerIndex = 0,
  className,
  style,
  onPointerMove,
  children,
  ...props
}: Readonly<GlassSpotlightCardProps>) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = React.useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    if (!("IntersectionObserver" in window)) return true;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  React.useEffect(() => {
    if (revealed) return;
    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [revealed]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const node = cardRef.current;
    if (node) {
      const rect = node.getBoundingClientRect();
      node.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      node.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    }
    onPointerMove?.(event);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      style={{
        transitionDelay: `${Math.min(staggerIndex, 6) * 70}ms`,
        ...style,
      }}
      className={cn(
        "group/glass relative min-w-0 overflow-hidden rounded-surface border border-border-default/80 bg-surface/65 shadow-sm ring-1 ring-inset ring-ink-primary/5 backdrop-blur-xl",
        "transition-[opacity,transform,border-color,box-shadow] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        "hover:border-border-strong hover:shadow-md",
        revealed
          ? "translate-y-0 opacity-100"
          : "translate-y-4 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden"
      >
        <span
          className={cn(
            "block h-full w-1/2 bg-linear-to-r from-transparent via-accent-brand/80 to-transparent opacity-0 motion-reduce:hidden",
            revealed && "animate-hairline-shimmer",
          )}
        />
      </span>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/glass:opacity-100 motion-reduce:hidden"
        style={{
          background:
            "radial-gradient(380px circle at var(--spot-x, 50%) var(--spot-y, 0%), color-mix(in oklab, var(--accent-brand) 13%, transparent), transparent 75%)",
        }}
      />

      <div className="relative z-10 h-full min-w-0">{children}</div>
    </div>
  );
}
