"use client";

import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import type { PrivilegedUser } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Activity } from "lucide-react";

export function FleetRiskChart({ users }: { users: PrivilegedUser[] }) {
  const len = Math.max(...users.map((u) => u.trend.length));
  const hours = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"];
  const data = Array.from({ length: len }).map((_, i) => {
    const avg =
      users.reduce((sum, u) => sum + (u.trend[i] ?? u.trend[u.trend.length - 1]), 0) / users.length;
    return { time: hours[i] ?? `T-${len - i}`, avgRisk: Math.round(avg) };
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-cyan" /> Fleet Average Risk — Today
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="fleetGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22D3EE" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#22D3EE" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1C2740" vertical={false} />
              <XAxis dataKey="time" stroke="#5C6786" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#5C6786" fontSize={11} tickLine={false} axisLine={false} domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  background: "#0C1322",
                  border: "1px solid #1C2740",
                  borderRadius: 12,
                  fontSize: 12,
                }}
                labelStyle={{ color: "#93A0BD" }}
              />
              <Area
                type="monotone"
                dataKey="avgRisk"
                stroke="#22D3EE"
                strokeWidth={2}
                fill="url(#fleetGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
