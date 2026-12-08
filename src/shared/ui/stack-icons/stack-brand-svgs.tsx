import * as React from "react";
import { cn } from "@/registry/lib/cn";

type IconProps = Readonly<React.SVGProps<SVGSVGElement>>;

export function FigmaIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("size-4 shrink-0", className)}
      {...props}
    >
      <path
        d="M8.5 2H12V9H8.5C6.567 9 5 7.433 5 5.5C5 3.567 6.567 2 8.5 2Z"
        fill="currentColor"
        className="fill-current opacity-90 transition-all duration-200 group-hover:fill-[#F24E1E] group-hover:opacity-100"
      />
      <path
        d="M12 2H15.5C17.433 2 19 3.567 19 5.5C19 7.433 17.433 9 15.5 9H12V2Z"
        fill="currentColor"
        className="fill-current opacity-75 transition-all duration-200 group-hover:fill-[#FF7262] group-hover:opacity-100"
      />
      <path
        d="M8.5 9H12V16H8.5C6.567 16 5 14.433 5 12.5C5 10.567 6.567 9 8.5 9Z"
        fill="currentColor"
        className="fill-current opacity-85 transition-all duration-200 group-hover:fill-[#A259FF] group-hover:opacity-100"
      />
      <circle
        cx="15.5"
        cy="12.5"
        r="3.5"
        fill="currentColor"
        className="fill-current opacity-65 transition-all duration-200 group-hover:fill-[#1ABCFE] group-hover:opacity-100"
      />
      <path
        d="M8.5 16H12V19.5C12 21.433 10.433 23 8.5 23C6.567 23 5 21.433 5 19.5C5 17.567 6.567 16 8.5 16Z"
        fill="currentColor"
        className="fill-current opacity-95 transition-all duration-200 group-hover:fill-[#0ACF83] group-hover:opacity-100"
      />
    </svg>
  );
}

export function NextJsIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("size-4 shrink-0", className)}
      {...props}
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="1.75"
        className="transition-colors duration-200 group-hover:fill-[#171717] group-hover:stroke-[#171717] dark:group-hover:fill-[#fafafa] dark:group-hover:stroke-[#fafafa]"
      />
      <path
        d="M9 15.5V8.5L16.8 18.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-colors duration-200 group-hover:stroke-[#ffffff] dark:group-hover:stroke-[#09090b]"
      />
      <path
        d="M15 8.5V13.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        className="transition-colors duration-200 group-hover:stroke-[#ffffff] dark:group-hover:stroke-[#09090b]"
      />
    </svg>
  );
}

export function ReactIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn(
        "size-4 shrink-0 transition-colors duration-200 group-hover:text-[#087EA4] dark:group-hover:text-[#61DAFB]",
        className,
      )}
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

export function TypeScriptIcon({ className, ...props }: IconProps) {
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
        className="transition-colors duration-200 group-hover:fill-[#3178C6] group-hover:stroke-[#3178C6]"
      />
      <path
        d="M7.5 11.5H11.5M9.5 11.5V16.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        className="transition-colors duration-200 group-hover:stroke-[#ffffff]"
      />
      <path
        d="M16.5 12.2C16.1 11.7 15.5 11.5 14.8 11.5C13.8 11.5 13.2 12 13.2 12.8C13.2 13.6 13.9 13.9 14.9 14.1C15.9 14.3 16.6 14.6 16.6 15.4C16.6 16.2 15.8 16.6 14.8 16.6C14 16.6 13.4 16.3 13 15.8"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-colors duration-200 group-hover:stroke-[#ffffff]"
      />
    </svg>
  );
}

export function TailwindCssIcon({ className, ...props }: IconProps) {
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
        className="transition-colors duration-200 group-hover:fill-[#06B6D4]"
      />
    </svg>
  );
}

export function RadixUiIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn(
        "size-4 shrink-0 transition-colors duration-200 group-hover:text-[#111827] dark:group-hover:text-[#ffffff]",
        className,
      )}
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

export function LinkedInIcon({ className, ...props }: IconProps) {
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
        className="transition-colors duration-200 group-hover:fill-[#0A66C2] group-hover:stroke-[#0A66C2]"
      />
      <circle
        cx="8.2"
        cy="8.3"
        r="1.1"
        fill="currentColor"
        className="transition-colors duration-200 group-hover:fill-[#ffffff]"
      />
      <path
        d="M8.2 10.8V16.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        className="transition-colors duration-200 group-hover:stroke-[#ffffff]"
      />
      <path
        d="M11.6 16.2V10.8M11.6 13.1C11.6 11.7 12.5 10.8 13.8 10.8C15.1 10.8 15.9 11.7 15.9 13.1V16.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-colors duration-200 group-hover:stroke-[#ffffff]"
      />
    </svg>
  );
}
