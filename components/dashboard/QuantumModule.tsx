"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Progress } from "@/components/ui/Progress";
import type { QuantumAsset } from "@/lib/types";
import { Atom, ShieldCheck, ShieldAlert, RefreshCw } from "lucide-react";

const statusMeta = {
  quantum_safe: { label: "Quantum Safe", icon: ShieldCheck, color: "text-risk-safe", bg: "bg-risk-safe/10" },
  quantum_vulnerable: { label: "Quantum Vulnerable", icon: ShieldAlert, color: "text-risk-critical", bg: "bg-risk-critical/10" },
  migrating: { label: "Migrating", icon: RefreshCw, color: "text-risk-watch", bg: "bg-risk-watch/10" },
};

export function QuantumModule({ assets }: { assets: QuantumAsset[] }) {
  const safe = assets.filter((a) => a.status === "quantum_safe").length;
  const readiness = Math.round((assets.reduce((s, a) => s + a.migrationProgress, 0) / (assets.length * 100)) * 100);

  return (
    <Card id="quantum">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Atom className="h-4 w-4 text-cyan" /> Quantum Readiness
        </CardTitle>
        <span className="font-mono text-xs text-ink-muted">
          {safe}/{assets.length} assets safe
        </span>
      </CardHeader>
      <CardContent>
        <div className="mb-5 flex items-center gap-4 rounded-xl border border-hairline bg-panel p-4">
          <div className="relative h-16 w-16 shrink-0">
            <svg viewBox="0 0 60 60" className="h-full w-full -rotate-90">
              <circle cx="30" cy="30" r="26" fill="none" stroke="#1C2740" strokeWidth="6" />
              <circle
                cx="30"
                cy="30"
                r="26"
                fill="none"
                stroke="#22D3EE"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 26}
                strokeDashoffset={2 * Math.PI * 26 * (1 - readiness / 100)}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center font-mono text-sm font-bold text-ink">
              {readiness}%
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-ink">Fleet Readiness Score</p>
            <p className="text-xs text-ink-muted">
              Post-quantum cryptography migration progress across all monitored assets.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {assets.map((a) => {
            const meta = statusMeta[a.status];
            const Icon = meta.icon;
            return (
              <div key={a.id} className="rounded-xl border border-hairline bg-panel p-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-ink">{a.name}</p>
                    <p className="text-xs text-ink-faint">
                      {a.type} · {a.encryption}
                    </p>
                  </div>
                  <span className={`flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-mono ${meta.bg} ${meta.color}`}>
                    <Icon className="h-3 w-3" /> {meta.label}
                  </span>
                </div>
                <p className="mt-2 text-xs text-ink-muted">{a.recommendation}</p>
                <div className="mt-2 flex items-center gap-2">
                  <Progress value={a.migrationProgress} className="h-1.5" />
                  <span className="font-mono text-[11px] text-ink-faint">{a.migrationProgress}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
