import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { RiskLevel } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function riskLevelFromScore(score: number): RiskLevel {
  if (score >= 90) return "critical";
  if (score >= 70) return "high";
  if (score >= 45) return "elevated";
  if (score >= 20) return "watch";
  return "safe";
}

export const riskColorMap: Record<RiskLevel, string> = {
  safe: "#22C55E",
  watch: "#EAB308",
  elevated: "#F59E0B",
  high: "#F97316",
  critical: "#EF4444",
};

export const riskLabelMap: Record<RiskLevel, string> = {
  safe: "Safe",
  watch: "Watch",
  elevated: "Elevated",
  high: "High Risk",
  critical: "Critical",
};

export function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

export function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const seconds = Math.floor(diff / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ago`;
}

export function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}
