import { cn } from "@/lib/utils";
import type { RiskLevel } from "@/lib/types";
import type { HTMLAttributes } from "react";

const riskStyles: Record<RiskLevel, string> = {
  safe: "bg-risk-safe/15 text-risk-safe border-risk-safe/30",
  watch: "bg-risk-watch/15 text-risk-watch border-risk-watch/30",
  elevated: "bg-risk-elevated/15 text-risk-elevated border-risk-elevated/30",
  high: "bg-risk-high/15 text-risk-high border-risk-high/30",
  critical: "bg-risk-critical/15 text-risk-critical border-risk-critical/30",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  level?: RiskLevel;
}

export function Badge({ className, level, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-mono font-medium",
        level ? riskStyles[level] : "bg-panel-light text-ink-muted border-hairline",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
