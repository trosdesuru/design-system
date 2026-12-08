import * as React from "react";
import { cn } from "@/registry/lib/cn";
import {
  FigmaIcon,
  NextJsIcon,
  RadixUiIcon,
  ReactIcon,
  TailwindCssIcon,
  TypeScriptIcon,
} from "./stack-brand-svgs";

export {
  FigmaIcon,
  LinkedInIcon,
  NextJsIcon,
  RadixUiIcon,
  ReactIcon,
  TailwindCssIcon,
  TypeScriptIcon,
} from "./stack-brand-svgs";

export interface StackTechnology {
  id: string;
  name: string;
  href: string;
  Icon: React.ComponentType<Readonly<React.SVGProps<SVGSVGElement>>>;
}

export const STACK_TECHNOLOGIES: readonly StackTechnology[] = [
  {
    id: "figma",
    name: "Figma",
    href: "https://figma.com",
    Icon: FigmaIcon,
  },
  {
    id: "nextjs",
    name: "Next.js 16",
    href: "https://nextjs.org",
    Icon: NextJsIcon,
  },
  {
    id: "react",
    name: "React 19",
    href: "https://react.dev",
    Icon: ReactIcon,
  },
  {
    id: "typescript",
    name: "TypeScript",
    href: "https://www.typescriptlang.org",
    Icon: TypeScriptIcon,
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS v4",
    href: "https://tailwindcss.com",
    Icon: TailwindCssIcon,
  },
  {
    id: "radixui",
    name: "Radix UI",
    href: "https://www.radix-ui.com",
    Icon: RadixUiIcon,
  },
];

export interface StackIconStripProps {
  ariaLabel: string;
  compact?: boolean;
  className?: string;
}

export function StackIconStrip({
  ariaLabel,
  compact = false,
  className,
}: Readonly<StackIconStripProps>) {
  return (
    <ul
      aria-label={ariaLabel}
      className={cn(
        "flex items-center gap-1",
        !compact && "flex-wrap",
        className,
      )}
    >
      {STACK_TECHNOLOGIES.map(({ id, name, href, Icon }) => (
        <li key={id}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            title={name}
            aria-label={name}
            className={cn(
              "group inline-flex items-center justify-center rounded-control border border-transparent text-ink-secondary transition-colors",
              "hover:border-border-default hover:bg-subtle hover:text-ink-primary",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring",
              compact ? "size-7" : "size-8",
            )}
          >
            <Icon className={compact ? "size-3.5" : "size-4"} />
          </a>
        </li>
      ))}
    </ul>
  );
}
