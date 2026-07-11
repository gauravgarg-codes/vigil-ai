import type { PrivilegedUser } from "./types";
import { riskLabelMap } from "./utils";

function findUserByName(users: PrivilegedUser[], text: string): PrivilegedUser | undefined {
  const lower = text.toLowerCase();
  return users.find((u) => {
    const first = u.name.split(" ")[0].toLowerCase();
    return lower.includes(u.name.toLowerCase()) || lower.includes(first);
  });
}

function explainUser(user: PrivilegedUser): string {
  const top = [...user.events].sort((a, b) => b.delta - a.delta).slice(0, 4);
  const reasons = top.map((e) => `+${e.delta} ${e.label}`).join(", ");
  return `${user.name} (${user.role}) has a live risk score of ${user.riskScore}/100 — ${riskLabelMap[user.riskLevel]}, at ${user.confidence}% model confidence.\n\nTop contributing factors: ${reasons}.\n\nLatest event: "${user.events[0]?.detail ?? "No recent events."}"`;
}

function summarizeIncidents(users: PrivilegedUser[]): string {
  const risky = users.filter((u) => u.riskScore >= 45).sort((a, b) => b.riskScore - a.riskScore);
  if (risky.length === 0) {
    return "No elevated-risk sessions today. All privileged accounts are within normal behavioral baselines.";
  }
  const lines = risky
    .map((u) => `• ${u.name} — ${u.riskScore}/100 (${riskLabelMap[u.riskLevel]}), ${u.events.length} tracked events`)
    .join("\n");
  return `Today's incident summary — ${risky.length} account(s) flagged for review:\n\n${lines}\n\nRecommend prioritizing accounts above 85 for immediate session review.`;
}

function whoToInvestigate(users: PrivilegedUser[]): string {
  const sorted = [...users].sort((a, b) => b.riskScore - a.riskScore);
  const top = sorted[0];
  if (!top || top.riskScore < 20) {
    return "No account currently warrants investigation — all privileged sessions are within safe behavioral bounds.";
  }
  const topFactor = [...top.events].sort((a, b) => b.delta - a.delta)[0];
  return `Investigate ${top.name} first. Risk score ${top.riskScore}/100 (${riskLabelMap[top.riskLevel]}), driven primarily by "${topFactor?.label ?? "multiple factors"}" (+${topFactor?.delta ?? 0}).\n\nDevice: ${top.device}\nLocation: ${top.location}\nStatus: ${top.status.replace("_", " ")}`;
}

function suspiciousBehaviour(users: PrivilegedUser[]): string {
  const events = users
    .flatMap((u) => u.events.map((e) => ({ ...e, userName: u.name })))
    .filter((e) => e.delta >= 18)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 6);
  if (events.length === 0) return "No high-severity behavioral anomalies detected in the current window.";
  const lines = events.map((e) => `• ${e.userName}: ${e.label} (+${e.delta}) — ${e.detail}`).join("\n");
  return `Suspicious behaviour detected across privileged sessions:\n\n${lines}`;
}

function executiveReport(users: PrivilegedUser[]): string {
  const avg = Math.round(users.reduce((s, u) => s + u.riskScore, 0) / users.length);
  const critical = users.filter((u) => u.riskLevel === "critical" || u.riskLevel === "high").length;
  return `Executive Summary — Privileged Access Risk\n\nAverage fleet risk score: ${avg}/100\nAccounts requiring attention: ${critical}\nHighest individual risk: ${Math.max(...users.map((u) => u.riskScore))}/100\n\nRecommendation: ${critical > 0 ? "Escalate the flagged accounts to SOC for manual session review within the hour." : "No immediate escalation required; continue standard monitoring cadence."}`;
}

export function getCopilotResponse(query: string, users: PrivilegedUser[]): string {
  const q = query.toLowerCase();

  const mentioned = findUserByName(users, q);
  if (mentioned && (q.includes("why") || q.includes("risk") || q.includes("explain"))) {
    return explainUser(mentioned);
  }

  if (q.includes("summar") && (q.includes("incident") || q.includes("today"))) {
    return summarizeIncidents(users);
  }

  if (q.includes("investigate") || q.includes("who should")) {
    return whoToInvestigate(users);
  }

  if (q.includes("suspicious") || q.includes("anomal")) {
    return suspiciousBehaviour(users);
  }

  if (q.includes("executive") || q.includes("report") || q.includes("ceo")) {
    return executiveReport(users);
  }

  if (mentioned) {
    return explainUser(mentioned);
  }

  if (q.includes("quantum")) {
    return "3 of 6 monitored assets are quantum-vulnerable (RSA-2048/3072 or ECDHE key exchange). Recommend prioritizing the Core Banking DB Cluster and Customer PII Warehouse for CRYSTALS-Kyber migration — both hold regulated customer data.";
  }

  return "I can help with questions like:\n\n• \"Why is Akash risky?\"\n• \"Summarize today's incidents\"\n• \"Which employee should I investigate first?\"\n• \"Show suspicious behaviour\"\n• \"Generate executive report\"\n\nTry one of these, or ask about a specific analyst by name.";
}

export const SUGGESTED_PROMPTS = [
  "Why is Akash Roy risky?",
  "Summarize today's incidents",
  "Which employee should I investigate first?",
  "Show suspicious behaviour",
  "Generate executive report",
];
