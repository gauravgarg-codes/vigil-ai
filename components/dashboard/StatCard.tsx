"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  suffix,
  icon: Icon,
  tone = "cyan",
  trend,
}: {
  label: string;
  value: number | string;
  suffix?: string;
  icon: LucideIcon;
  tone?: "cyan" | "critical" | "safe" | "electric" | "watch";
  trend?: string;
}) {
  const toneClasses: Record<string, string> = {
    cyan: "text-cyan bg-cyan/10",
    critical: "text-risk-critical bg-risk-critical/10",
    safe: "text-risk-safe bg-risk-safe/10",
    electric: "text-electric bg-electric/10",
    watch: "text-risk-watch bg-risk-watch/10",
  };

  return (
    <Card className="relative overflow-hidden p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-ink-faint">{label}</p>
          <div className="mt-2 flex items-baseline gap-1">
            <motion.span
              key={String(value)}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-3xl font-bold mono-tabular text-ink"
            >
              {value}
            </motion.span>
            {suffix && <span className="text-sm text-ink-faint">{suffix}</span>}
          </div>
          {trend && <p className="mt-1 text-xs text-ink-muted">{trend}</p>}
        </div>
        <div className={cn("rounded-xl p-2.5", toneClasses[tone])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </Card>
  );
}
