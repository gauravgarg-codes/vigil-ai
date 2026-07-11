"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { PrivilegedUser, RiskLevel } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { riskLabelMap, timeAgo } from "@/lib/utils";
import { MapPin, Laptop } from "lucide-react";

const filters: { label: string; value: RiskLevel | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Critical", value: "critical" },
  { label: "High", value: "high" },
  { label: "Elevated", value: "elevated" },
  { label: "Watch", value: "watch" },
  { label: "Safe", value: "safe" },
];

export function SessionTable({
  users,
  search,
  selectedId,
  onSelect,
}: {
  users: PrivilegedUser[];
  search: string;
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const [filter, setFilter] = useState<RiskLevel | "all">("all");

  const filtered = users
    .filter((u) => filter === "all" || u.riskLevel === filter)
    .filter((u) =>
      search.trim() === ""
        ? true
        : `${u.name} ${u.role} ${u.device} ${u.location}`.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => b.riskScore - a.riskScore);

  return (
    <Card id="sessions">
      <CardHeader className="flex-wrap gap-3">
        <CardTitle>Live Privileged Sessions</CardTitle>
        <div className="flex flex-wrap gap-1.5">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                filter === f.value
                  ? "border-cyan/40 bg-cyan/10 text-cyan"
                  : "border-hairline text-ink-muted hover:text-ink"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-hairline text-left font-mono text-[11px] uppercase tracking-wider text-ink-faint">
                <th className="pb-2 pr-2 font-medium">User</th>
                <th className="pb-2 pr-2 font-medium">Role</th>
                <th className="pb-2 pr-2 font-medium">Location / Device</th>
                <th className="pb-2 pr-2 font-medium">Risk Score</th>
                <th className="pb-2 pr-2 font-medium">Status</th>
                <th className="pb-2 font-medium">Last Event</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence initial={false}>
                {filtered.map((u) => (
                  <motion.tr
                    key={u.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={() => onSelect(u.id)}
                    className={`cursor-pointer border-b border-hairline/60 transition-colors hover:bg-panel-light/60 ${
                      selectedId === u.id ? "bg-panel-light/80" : ""
                    }`}
                  >
                    <td className="py-3 pr-2">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-electric/30 to-cyan/30 font-mono text-xs font-bold text-cyan">
                          {u.avatarSeed}
                        </div>
                        <span className="font-medium text-ink">{u.name}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-2 text-ink-muted">{u.role}</td>
                    <td className="py-3 pr-2">
                      <div className="flex items-center gap-1 text-xs text-ink-muted">
                        <MapPin className="h-3 w-3" /> {u.location}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-ink-faint">
                        <Laptop className="h-3 w-3" /> {u.device}
                      </div>
                    </td>
                    <td className="py-3 pr-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-base font-bold mono-tabular text-ink">{u.riskScore}</span>
                        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-panel-light">
                          <div
                            className="h-full rounded-full transition-all duration-700"
                            style={{
                              width: `${u.riskScore}%`,
                              backgroundColor:
                                u.riskLevel === "critical"
                                  ? "#EF4444"
                                  : u.riskLevel === "high"
                                  ? "#F97316"
                                  : u.riskLevel === "elevated"
                                  ? "#F59E0B"
                                  : u.riskLevel === "watch"
                                  ? "#EAB308"
                                  : "#22C55E",
                            }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-2">
                      <Badge level={u.riskLevel}>{riskLabelMap[u.riskLevel]}</Badge>
                    </td>
                    <td className="py-3 text-xs text-ink-muted">
                      {u.events[0] ? (
                        <>
                          <span className="text-ink">{u.events[0].label}</span>
                          <div className="text-ink-faint">{timeAgo(u.events[0].timestamp)}</div>
                        </>
                      ) : (
                        "—"
                      )}
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="py-8 text-center text-sm text-ink-faint">No sessions match this filter.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
