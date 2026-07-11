"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { PrivilegedUser } from "@/lib/types";
import { Siren, Loader2 } from "lucide-react";

export function AttackSimulation({
  users,
  isRunning,
  targetId,
  onTargetChange,
  onLaunch,
}: {
  users: PrivilegedUser[];
  isRunning: boolean;
  targetId: string;
  onTargetChange: (id: string) => void;
  onLaunch: () => void;
}) {
  return (
    <Card id="attack" className="border-risk-critical/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Siren className="h-4 w-4 text-risk-critical" /> Attack Simulation
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-xs text-ink-muted">
          Simulate an insider threat: a privileged employee attempts to exfiltrate a customer
          database. Watch VIGIL detect, score, and respond in real time.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <select
            value={targetId}
            onChange={(e) => onTargetChange(e.target.value)}
            disabled={isRunning}
            className="flex-1 rounded-xl border border-hairline bg-panel px-3 py-2.5 text-sm text-ink focus:border-cyan/50 focus:outline-none"
          >
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} — {u.role}
              </option>
            ))}
          </select>
          <Button variant="danger" onClick={onLaunch} disabled={isRunning}>
            {isRunning ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Attack in progress…
              </>
            ) : (
              <>
                <Siren className="h-4 w-4" /> Launch Insider Attack
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
