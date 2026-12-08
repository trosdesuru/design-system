import "@testing-library/jest-dom/vitest";
import * as React from "react";
import { vi } from "vitest";

if (typeof window !== "undefined" && typeof window.matchMedia !== "function") {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

const candidatePrototypes: Array<EventTarget | undefined> = [
  typeof EventTarget !== "undefined" ? EventTarget.prototype : undefined,
  typeof Node !== "undefined" ? Node.prototype : undefined,
  typeof Element !== "undefined" ? Element.prototype : undefined,
  typeof HTMLElement !== "undefined" ? HTMLElement.prototype : undefined,
  typeof window !== "undefined" ? window.EventTarget?.prototype : undefined,
  typeof window !== "undefined" ? window.Element?.prototype : undefined,
  typeof window !== "undefined" ? window.HTMLElement?.prototype : undefined,
];

const polyfillTargets = new Set(
  candidatePrototypes.filter(
    (proto): proto is EventTarget => proto !== undefined,
  ),
);

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    refresh: vi.fn(),
  }),
  usePathname: () => "/es",
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({ locale: "es" }),
  redirect: vi.fn(),
  notFound: vi.fn(),
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) =>
    React.createElement("a", { href, ...props }, children),
}));

for (const proto of polyfillTargets) {
  const target = proto as unknown as Record<string, unknown>;

  if (typeof target.hasPointerCapture !== "function") {
    Object.defineProperty(proto, "hasPointerCapture", {
      value: () => false,
      configurable: true,
      writable: true,
    });
  }
  if (typeof target.setPointerCapture !== "function") {
    Object.defineProperty(proto, "setPointerCapture", {
      value: () => {},
      configurable: true,
      writable: true,
    });
  }
  if (typeof target.releasePointerCapture !== "function") {
    Object.defineProperty(proto, "releasePointerCapture", {
      value: () => {},
      configurable: true,
      writable: true,
    });
  }
  if (typeof target.scrollIntoView !== "function") {
    Object.defineProperty(proto, "scrollIntoView", {
      value: () => {},
      configurable: true,
      writable: true,
    });
  }
}

if (
  typeof window !== "undefined" &&
  typeof window.ResizeObserver !== "function"
) {
  class ResizeObserverMock {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  window.ResizeObserver = ResizeObserverMock;
  globalThis.ResizeObserver = ResizeObserverMock;
}

if (typeof HTMLCanvasElement !== "undefined") {
  Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
    value: () => null,
    configurable: true,
    writable: true,
  });
}
