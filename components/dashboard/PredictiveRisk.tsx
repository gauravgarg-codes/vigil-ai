"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from "recharts";
import type { PrivilegedUser } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { TrendingUp, AlertTriangle } from "lucide-react";
import { clamp } from "@/lib/utils";

export function PredictiveRisk({ user }: { user: PrivilegedUser }) {
  const history = user.trend.map((v, i) => ({ step: i - user.trend.length, actual: v, forecast: null as number | null }));

  // simple linear-ish projection based on recent slope
  const recent = user.trend.slice(-3);
  const slope = recent.length > 1 ? (recent[recent.length - 1] - recent[0]) / (recent.length - 1) : 0;
  const forecastPoints = 4;
  const lastActual = user.trend[user.trend.length - 1];

  const forecast = Array.from({ length: forecastPoints }).map((_, i) => ({
    step: i + 1,
    actual: null as number | null,
    forecast: Math.round(clamp(lastActual + slope * (i + 1) * 1.1, 0, 100)),
  }));

  // bridge point so the line connects
  const bridge = { step: 0, actual: lastActual, forecast: lastActual };
  const data = [...history, bridge, ...forecast];

  const compromiseProbability = clamp(Math.round(lastActual * 0.9 + Math.max(0, slope) * 3), 0, 99);
  const probLabel =
    compromiseProbability >= 70 ? "High" : compromiseProbability >= 40 ? "Moderate" : "Low";
  const probColor =
    compromiseProbability >= 70 ? "text-risk-critical" : compromiseProbability >= 40 ? "text-risk-elevated" : "text-risk-safe";

  return (
    <Card id="predictive">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-cyan" /> Predictive Risk — {user.name}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1C2740" vertical={false} />
              <XAxis dataKey="step" stroke="#5C6786" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#5C6786" fontSize={11} tickLine={false} axisLine={false} domain={[0, 100]} />
              <ReferenceLine x={0} stroke="#1C2740" strokeDasharray="4 4" />
              <Tooltip
                contentStyle={{ background: "#0C1322", border: "1px solid #1C2740", borderRadius: 12, fontSize: 12 }}
                labelStyle={{ color: "#93A0BD" }}
              />
              <Line type="monotone" dataKey="actual" stroke="#3B82F6" strokeWidth={2.5} dot={false} />
              <Line
                type="monotone"
                dataKey="forecast"
                stroke="#EF4444"
                strokeWidth={2.5}
                strokeDasharray="6 4"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-xl border border-hairline bg-panel p-4">
          <div className={`rounded-lg p-2 ${probColor} bg-current/10`}>
            <AlertTriangle className={`h-5 w-5 ${probColor}`} />
          </div>
          <div>
            <p className="text-sm text-ink">
              <span className={`font-mono font-bold ${probColor}`}>{compromiseProbability}%</span>{" "}
              probability of insider compromise in the next 24 hours
            </p>
            <p className="text-xs text-ink-muted">
              Forecast confidence: {probLabel} — based on behavioral trajectory and event velocity.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
