"use client";

import { useState } from "react";
import { Header } from "@/components/dashboard/Header";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { executiveMetrics, quantumAssets } from "@/lib/mockData";
import { useVigilEngine } from "@/lib/riskEngine";
import { riskLevelFromScore, riskLabelMap } from "@/lib/utils";
import {
  Gauge,
  DollarSign,
  ShieldAlert,
  ClipboardCheck,
  Building2,
  TrendingUp,
} from "lucide-react";
import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  PolarAngleAxis,
} from "recharts";

export default function ExecutivePage() {
  const { users } = useVigilEngine();
  const [search, setSearch] = useState("");

  const avgRisk = Math.round(users.reduce((s, u) => s + u.riskScore, 0) / users.length);
  const level = riskLevelFromScore(avgRisk);
  const criticalAssets = quantumAssets.filter((a) => a.status === "quantum_vulnerable").length;

  const gaugeData = [{ name: "risk", value: avgRisk, fill: "#22D3EE" }];

  return (
    <div className="min-h-screen bg-void">
      <Header search={search} onSearch={setSearch} />
      <div className="flex">
        <Sidebar />
        <main className="min-w-0 flex-1 space-y-6 p-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink flex items-center gap-2">
              <Building2 className="h-6 w-6 text-cyan" /> Executive Risk Overview
            </h2>
            <p className="text-sm text-ink-muted">
              Business-level view of privileged access risk for board and leadership reporting.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Card className="flex flex-col items-center justify-center p-6 lg:col-span-1">
              <div className="h-52 w-52">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart
                    innerRadius="70%"
                    outerRadius="100%"
                    data={gaugeData}
                    startAngle={220}
                    endAngle={-40}
                  >
                    <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                    <RadialBar dataKey="value" cornerRadius={20} background={{ fill: "#111A2E" }} />
                  </RadialBarChart>
                </ResponsiveContainer>
              </div>
              <div className="-mt-24 flex flex-col items-center">
                <span className="font-mono text-4xl font-bold text-ink">{avgRisk}</span>
                <Badge level={level} className="mt-2">
                  {riskLabelMap[level]}
                </Badge>
              </div>
              <p className="mt-6 text-center text-xs text-ink-muted">
                Current organization-wide privileged access risk level
              </p>
            </Card>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2">
              <MetricTile
                icon={DollarSign}
                label="Estimated Financial Impact"
                value={`$${executiveMetrics.estimatedFinancialImpact}M`}
                tone="critical"
                note="Modeled exposure if the highest-risk session is not contained"
              />
              <MetricTile
                icon={ShieldAlert}
                label="Critical Assets at Risk"
                value={criticalAssets}
                tone="critical"
                note="Systems using quantum-vulnerable encryption"
              />
              <MetricTile
                icon={ClipboardCheck}
                label="Compliance Score"
                value={`${executiveMetrics.complianceScore}%`}
                tone="safe"
                note="Alignment with RBI / PCI-DSS privileged access controls"
              />
              <MetricTile
                icon={TrendingUp}
                label="Insider Threat Probability"
                value={`${executiveMetrics.insiderThreatProbability}%`}
                tone="watch"
                note="Next-24h probability, highest-risk active session"
              />
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gauge className="h-4 w-4 text-cyan" /> Business Risk by Department
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Object.entries(
                  users.reduce<Record<string, number[]>>((acc, u) => {
                    acc[u.department] = acc[u.department] ?? [];
                    acc[u.department].push(u.riskScore);
                    return acc;
                  }, {})
                ).map(([dept, scores]) => {
                  const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
                  const lvl = riskLevelFromScore(avg);
                  return (
                    <div key={dept} className="flex items-center gap-4">
                      <span className="w-44 shrink-0 text-sm text-ink-muted">{dept}</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-panel-light">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{
                            width: `${avg}%`,
                            backgroundColor:
                              lvl === "critical"
                                ? "#EF4444"
                                : lvl === "high"
                                ? "#F97316"
                                : lvl === "elevated"
                                ? "#F59E0B"
                                : lvl === "watch"
                                ? "#EAB308"
                                : "#22C55E",
                          }}
                        />
                      </div>
                      <span className="w-10 shrink-0 text-right font-mono text-sm text-ink">{avg}</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <footer className="pb-6 pt-2 text-center font-mono text-[11px] text-ink-faint">
            VIGIL AI · Executive Reporting · Figures are illustrative demo data
          </footer>
        </main>
      </div>
    </div>
  );
}

function MetricTile({
  icon: Icon,
  label,
  value,
  note,
  tone,
}: {
  icon: any;
  label: string;
  value: string | number;
  note: string;
  tone: "critical" | "safe" | "watch";
}) {
  const toneMap = {
    critical: "text-risk-critical bg-risk-critical/10",
    safe: "text-risk-safe bg-risk-safe/10",
    watch: "text-risk-watch bg-risk-watch/10",
  };
  return (
    <Card className="p-5">
      <div className={`mb-3 inline-flex rounded-xl p-2.5 ${toneMap[tone]}`}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="font-mono text-[11px] uppercase tracking-wider text-ink-faint">{label}</p>
      <p className="mt-1 font-display text-2xl font-bold text-ink">{value}</p>
      <p className="mt-1 text-xs text-ink-muted">{note}</p>
    </Card>
  );
}
