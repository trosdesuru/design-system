// src/registry/atoms/button/button.tsx
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { IconLoader2 } from "@tabler/icons-react";
import { cn } from "@/registry/lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-control text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary: "bg-accent-primary text-accent-primary-fg hover:opacity-90",
        brand: "bg-accent-brand text-accent-brand-fg hover:opacity-90",
        secondary: "bg-subtle text-ink-primary hover:bg-border-default",
        outline:
          "border border-border-default bg-canvas text-ink-primary hover:bg-subtle",
        ghost: "text-ink-primary hover:bg-subtle",
        destructive: "bg-status-danger text-status-danger-fg hover:opacity-90",
      },
      size: {
        sm: "h-control-sm px-3 text-xs",
        md: "h-control-md px-4",
        lg: "h-control-lg px-6 text-base",
        icon: "h-control-md w-control-md p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        data-slot="button"
        disabled={disabled || isLoading}
        aria-busy={isLoading || undefined}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {isLoading && (
          <IconLoader2
            data-slot="button-spinner"
            className="size-4 animate-spin"
            aria-hidden="true"
          />
        )}
        {children}
      </button>
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
