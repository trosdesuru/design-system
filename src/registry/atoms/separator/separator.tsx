import * as React from "react";
import { cn } from "@/registry/lib/cn";

export interface SeparatorProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: "horizontal" | "vertical";
}

export function Separator({
  className,
  orientation = "horizontal",
  ...props
}: Readonly<SeparatorProps>) {
  return (
    <hr
      aria-orientation={orientation}
      data-slot="separator"
      className={cn(
        "shrink-0 border-0 bg-border-default",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
        className,
      )}
      {...props}
    />
  );
}
