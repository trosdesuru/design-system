import * as React from "react";
import { cn } from "@/registry/lib/cn";


export function FigmaIcon({
  className,
  ...props
}: Readonly<React.SVGProps<SVGSVGElement>>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("size-4 shrink-0", className)}
      {...props}
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M9 15.5V8.5L16.8 18.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 8.5V13.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function NextJsIcon({
  className,
  ...props
}: Readonly<React.SVGProps<SVGSVGElement>>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("size-4 shrink-0", className)}
      {...props}
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M8.5 16.5V7.5L16.5 16.5V7.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 16.5L19.5 13.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ReactIcon({
  className,
  ...props
}: Readonly<React.SVGProps<SVGSVGElement>>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("size-4 shrink-0", className)}
      {...props}
    >
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.8"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.8"
        transform="rotate(60 12 12)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.8"
        transform="rotate(120 12 12)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function TypeScriptIcon({
  className,
  ...props
}: Readonly<React.SVGProps<SVGSVGElement>>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("size-4 shrink-0", className)}
      {...props}
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="3.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M7.5 11.5H11.5M9.5 11.5V16.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path
        d="M16.5 12.2C16.1 11.7 15.5 11.5 14.8 11.5C13.8 11.5 13.2 12 13.2 12.8C13.2 13.6 13.9 13.9 14.9 14.1C15.9 14.3 16.6 14.6 16.6 15.4C16.6 16.2 15.8 16.6 14.8 16.6C14 16.6 13.4 16.3 13 15.8"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TailwindCssIcon({
  className,
  ...props
}: Readonly<React.SVGProps<SVGSVGElement>>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("size-4 shrink-0", className)}
      {...props}
    >
      <path
        d="M12 6.5C9.33 6.5 7.67 7.83 7 10.5C8 9.17 9.17 8.67 10.5 9C11.26 9.19 11.8 9.74 12.4 10.35C13.38 11.34 14.51 12.5 17 12.5C19.67 12.5 21.33 11.17 22 8.5C21 9.83 19.83 10.33 18.5 10C17.74 9.81 17.2 9.26 16.6 8.65C15.62 7.66 14.49 6.5 12 6.5ZM7 12.5C4.33 12.5 2.67 13.83 2 16.5C3 15.17 4.17 14.67 5.5 15C6.26 15.19 6.8 15.74 7.4 16.35C8.38 17.34 9.51 18.5 12 18.5C14.67 18.5 16.33 17.17 17 14.5C16 15.83 14.83 16.33 13.5 16C12.74 15.81 12.2 15.26 11.6 14.65C10.62 13.66 9.49 12.5 7 12.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function RadixUiIcon({
  className,
  ...props
}: Readonly<React.SVGProps<SVGSVGElement>>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("size-4 shrink-0", className)}
      {...props}
    >
      <path d="M6.5 4H11.5V9H6.5V4Z" fill="currentColor" />
      <path
        d="M11.5 11.5H6.5C6.5 14.2614 8.73858 16.5 11.5 16.5V11.5Z"
        fill="currentColor"
      />
      <circle cx="15.5" cy="6.5" r="2.5" fill="currentColor" />
    </svg>
  );
}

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
      className={cn("flex items-center gap-1", className)}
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
              "inline-flex items-center justify-center rounded-control border border-transparent text-ink-secondary transition-colors",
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
