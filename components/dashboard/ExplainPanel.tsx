"use client";

import { motion } from "framer-motion";
import type { PrivilegedUser } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { riskColorMap, riskLabelMap } from "@/lib/utils";
import { BrainCircuit } from "lucide-react";

export function ExplainPanel({ user }: { user: PrivilegedUser }) {
  const factors = [...user.events].sort((a, b) => b.delta - a.delta).slice(0, 6);
  const color = riskColorMap[user.riskLevel];
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (user.riskScore / 100) * circumference;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BrainCircuit className="h-4 w-4 text-cyan" /> Explainable AI
        </CardTitle>
        <Badge level={user.riskLevel}>{riskLabelMap[user.riskLevel]}</Badge>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-5">
          <div className="relative h-32 w-32 shrink-0">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle cx="60" cy="60" r="54" fill="none" stroke="#1C2740" strokeWidth="10" />
              <motion.circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke={color}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: offset }}
                transition={{ duration: 0.9, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono text-3xl font-bold mono-tabular text-ink">{user.riskScore}</span>
              <span className="text-[10px] uppercase tracking-wide text-ink-faint">/ 100</span>
            </div>
          </div>
          <div className="flex-1">
            <p className="text-sm text-ink">{user.name}</p>
            <p className="text-xs text-ink-muted">{user.role}</p>
            <div className="mt-2 flex items-center gap-1.5">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-panel-light">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-electric to-cyan"
                  style={{ width: `${user.confidence}%` }}
                />
              </div>
              <span className="font-mono text-xs text-cyan">{user.confidence}%</span>
            </div>
            <p className="mt-1 text-[11px] text-ink-faint">Model confidence</p>
          </div>
        </div>

        <div className="mt-5 space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-wider text-ink-faint">Reasoning breakdown</p>
          {factors.map((f, i) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between rounded-lg border border-hairline bg-panel px-3 py-2"
            >
              <div>
                <p className="text-xs font-medium text-ink">{f.label}</p>
                <p className="text-[11px] text-ink-faint">{f.detail}</p>
              </div>
              <span
                className={`shrink-0 pl-3 font-mono text-sm font-bold ${
                  f.delta >= 25 ? "text-risk-critical" : f.delta >= 15 ? "text-risk-high" : "text-risk-watch"
                }`}
              >
                +{f.delta}
              </span>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
