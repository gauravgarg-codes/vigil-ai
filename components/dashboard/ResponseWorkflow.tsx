"use client";

import { motion } from "framer-motion";
import type { PrivilegedUser } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Workflow, KeyRound, Lock, Siren, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const stages = [
  { threshold: 0, label: "Monitor", desc: "Baseline behavioral tracking", icon: CheckCircle2 },
  { threshold: 70, label: "Request MFA", desc: "Step-up authentication challenge", icon: KeyRound },
  { threshold: 85, label: "Lock Session", desc: "Privileged session suspended", icon: Lock },
  { threshold: 95, label: "Notify SOC", desc: "Analyst paged for manual review", icon: Siren },
];

export function ResponseWorkflow({ user }: { user: PrivilegedUser }) {
  const activeIndex = stages.reduce(
    (acc, s, i) => (user.riskScore >= s.threshold ? i : acc),
    0
  );

  return (
    <Card id="response">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Workflow className="h-4 w-4 text-cyan" /> Automated Response Workflow
        </CardTitle>
        <span className="font-mono text-xs text-ink-muted">{user.name}</span>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stages.map((s, i) => {
            const Icon = s.icon;
            const reached = i <= activeIndex;
            const isCurrent = i === activeIndex;
            return (
              <motion.div
                key={s.label}
                animate={isCurrent ? { scale: [1, 1.03, 1] } : {}}
                transition={{ duration: 1.6, repeat: isCurrent ? Infinity : 0 }}
                className={cn(
                  "relative rounded-xl border p-4 text-center",
                  reached ? "border-cyan/40 bg-cyan/5" : "border-hairline bg-panel opacity-50"
                )}
              >
                <div
                  className={cn(
                    "mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full",
                    reached ? "bg-cyan/15 text-cyan" : "bg-panel-light text-ink-faint"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <p className="text-xs font-semibold text-ink">{s.label}</p>
                <p className="mt-0.5 text-[10px] text-ink-faint">{s.desc}</p>
                <p className="mt-1 font-mono text-[10px] text-ink-faint">Risk ≥ {s.threshold}</p>
              </motion.div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
