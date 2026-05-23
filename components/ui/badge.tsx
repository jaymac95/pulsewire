import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  children
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border/80 bg-background/55 px-2.5 py-1 text-xs font-medium text-muted-foreground backdrop-blur",
        className
      )}
    >
      {children}
    </span>
  );
}
