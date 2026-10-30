import { cn } from "@/lib/utils";
import React from "react";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "lime" | "outline" | "status-in-progress" | "status-completed";
  children: React.ReactNode;
}

export function Badge({
  variant = "default",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono tracking-wider uppercase transition-colors select-none",
        variant === "default" && "bg-surface text-ink border border-hairline",
        variant === "lime" && "bg-lime text-lime-ink font-medium border border-hairline-strong",
        variant === "outline" && "bg-transparent text-ink-muted border border-hairline",
        variant === "status-in-progress" &&
          "bg-lime/20 text-ink border border-lime/50 font-medium",
        variant === "status-completed" &&
          "bg-surface text-ink-muted border border-hairline",
        className
      )}
      {...props}
    >
      {variant === "status-in-progress" && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ink opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-ink" />
        </span>
      )}
      {variant === "status-completed" && (
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-ink-muted" />
      )}
      {children}
    </span>
  );
}

