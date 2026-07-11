"use client";

import { useMemo, useState } from "react";
import { Activity, Users, ShieldAlert, Bell, Atom, ShieldCheck } from "lucide-react";
import { Header } from "@/components/dashboard/Header";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { StatCard } from "@/components/dashboard/StatCard";
import { SessionTable } from "@/components/dashboard/SessionTable";
import { ExplainPanel } from "@/components/dashboard/ExplainPanel";
import { BehaviorTimeline } from "@/components/dashboard/BehaviorTimeline";
import { FleetRiskChart } from "@/components/dashboard/FleetRiskChart";
import { PredictiveRisk } from "@/components/dashboard/PredictiveRisk";
import { QuantumModule } from "@/components/dashboard/QuantumModule";
import { ResponseWorkflow } from "@/components/dashboard/ResponseWorkflow";
import { AttackSimulation } from "@/components/dashboard/AttackSimulation";
import { Copilot } from "@/components/dashboard/Copilot";
import { useVigilEngine } from "@/lib/riskEngine";
import { quantumAssets } from "@/lib/mockData";

export default function DashboardPage() {
  const { users, alertsToday, isAttackRunning, runAttackSimulation } = useVigilEngine();
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(users[0].id);
  const [attackTargetId, setAttackTargetId] = useState(users[0].id);

  const selectedUser = useMemo(
    () => users.find((u) => u.id === selectedId) ?? users[0],
    [users, selectedId]
  );

  const activeSessions = users.filter((u) => u.status !== "closed").length;
  const highRisk = users.filter((u) => u.riskLevel === "high" || u.riskLevel === "critical").length;
  const avgRisk = Math.round(users.reduce((s, u) => s + u.riskScore, 0) / users.length);
  const quantumSafe = quantumAssets.filter((a) => a.status === "quantum_safe").length;
  const quantumVulnerable = quantumAssets.filter((a) => a.status === "quantum_vulnerable").length;

  return (
    <div className="min-h-screen bg-void">
      <Header search={search} onSearch={setSearch} />
      <div className="flex">
        <Sidebar />
        <main className="min-w-0 flex-1 space-y-6 p-6">
          {/* Stat cards */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
            <StatCard label="Active Sessions" value={activeSessions} icon={Users} tone="electric" />
            <StatCard label="High Risk Sessions" value={highRisk} icon={ShieldAlert} tone="critical" />
            <StatCard label="Average Risk Score" value={avgRisk} suffix="/100" icon={Activity} tone="watch" />
            <StatCard label="Alerts Today" value={alertsToday} icon={Bell} tone="cyan" />
            <StatCard label="Quantum Ready Assets" value={quantumSafe} icon={ShieldCheck} tone="safe" />
            <StatCard label="Quantum Vulnerable" value={quantumVulnerable} icon={Atom} tone="critical" />
          </div>

          {/* Sessions + Explain */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <SessionTable users={users} search={search} selectedId={selectedId} onSelect={setSelectedId} />
            </div>
            <ExplainPanel user={selectedUser} />
          </div>

          {/* Timeline + Fleet chart */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <BehaviorTimeline user={selectedUser} />
            <FleetRiskChart users={users} />
          </div>

          {/* Predictive + Copilot */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <PredictiveRisk user={selectedUser} />
            </div>
            <Copilot users={users} />
          </div>

          {/* Response workflow */}
          <ResponseWorkflow user={selectedUser} />

          {/* Quantum + Attack sim */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <QuantumModule assets={quantumAssets} />
            <AttackSimulation
              users={users}
              isRunning={isAttackRunning}
              targetId={attackTargetId}
              onTargetChange={setAttackTargetId}
              onLaunch={() => {
                setSelectedId(attackTargetId);
                runAttackSimulation(attackTargetId);
              }}
            />
          </div>

          <footer className="pb-6 pt-2 text-center font-mono text-[11px] text-ink-faint">
            VIGIL AI · Explainable Privileged Access Monitoring · Demo data, no real banking systems connected
          </footer>
        </main>
      </div>
    </div>
  );
}
