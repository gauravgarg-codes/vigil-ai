"use client";

import { motion } from "framer-motion";
import type { PrivilegedUser } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { formatTime } from "@/lib/utils";
import { GitCommitHorizontal } from "lucide-react";

export function BehaviorTimeline({ user }: { user: PrivilegedUser }) {
  const ordered = [...user.events].reverse();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <GitCommitHorizontal className="h-4 w-4 text-cyan" /> Behaviour Timeline — {user.name}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative pl-6">
          <div className="absolute bottom-2 left-[9px] top-2 w-px bg-hairline" />
          <div className="space-y-5">
            {ordered.map((e, i) => (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="relative"
              >
                <span
                  className={`absolute -left-6 top-1 h-3 w-3 rounded-full border-2 border-void ${
                    e.delta >= 25
                      ? "bg-risk-critical"
                      : e.delta >= 15
                      ? "bg-risk-high"
                      : "bg-cyan"
                  }`}
                />
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-ink">{e.label}</p>
                  <span className="font-mono text-[11px] text-ink-faint">{formatTime(e.timestamp)}</span>
                </div>
                <p className="text-xs text-ink-muted">{e.detail}</p>
                <p className="mt-0.5 font-mono text-xs text-risk-watch">Risk contribution +{e.delta}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
