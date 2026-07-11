"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { EventType, PrivilegedUser, RiskEvent } from "./types";
import { seedUsers } from "./mockData";
import { clamp, riskLevelFromScore } from "./utils";

interface EventTemplate {
  type: EventType;
  label: string;
  detail: (userName: string) => string;
  delta: [number, number]; // min, max
  weight: number; // probability weight for random ticks
}

export const EVENT_POOL: EventTemplate[] = [
  {
    type: "unknown_device",
    label: "Unknown Device",
    detail: () => "Device fingerprint not recognized from historical baseline.",
    delta: [15, 25],
    weight: 3,
  },
  {
    type: "new_country",
    label: "New Country",
    detail: () => "Session geolocation differs from user's established access region.",
    delta: [20, 32],
    weight: 2,
  },
  {
    type: "midnight_login",
    label: "Off-hours Access",
    detail: () => "Activity detected outside the user's typical working hours.",
    delta: [10, 18],
    weight: 3,
  },
  {
    type: "db_export",
    label: "Large Database Export",
    detail: () => "Export volume significantly exceeds the user's rolling baseline.",
    delta: [25, 35],
    weight: 1.5,
  },
  {
    type: "priv_escalation",
    label: "Privilege Escalation Attempt",
    detail: () => "Attempted to modify group membership or elevate access scope.",
    delta: [20, 30],
    weight: 1,
  },
  {
    type: "failed_command",
    label: "Repeated Failed Commands",
    detail: () => "Multiple failed privileged commands executed in a short window.",
    delta: [10, 20],
    weight: 2.5,
  },
  {
    type: "unusual_system",
    label: "Unusual System Access",
    detail: () => "Accessed a system outside the user's normal scope of duties.",
    delta: [15, 24],
    weight: 2,
  },
];

let idCounter = 1000;
function nextId() {
  idCounter += 1;
  return `evt-${idCounter}`;
}

function weightedPick<T extends { weight: number }>(items: T[]): T {
  const total = items.reduce((s, i) => s + i.weight, 0);
  let r = Math.random() * total;
  for (const item of items) {
    r -= item.weight;
    if (r <= 0) return item;
  }
  return items[items.length - 1];
}

function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateRandomEvent(user: PrivilegedUser): RiskEvent {
  const template = weightedPick(EVENT_POOL);
  const delta = randInt(template.delta[0], template.delta[1]);
  return {
    id: nextId(),
    userId: user.id,
    type: template.type,
    label: template.label,
    delta,
    detail: template.detail(user.name),
    timestamp: new Date().toISOString(),
  };
}

export function applyEvent(user: PrivilegedUser, event: RiskEvent): PrivilegedUser {
  const newScore = clamp(user.riskScore + event.delta, 0, 100);
  const newTrend = [...user.trend.slice(-11), newScore];
  let status = user.status;
  if (newScore > 95) status = "locked";
  else if (newScore > 85) status = "locked";
  else if (newScore > 70) status = "mfa_pending";
  else status = "active";

  return {
    ...user,
    riskScore: newScore,
    riskLevel: riskLevelFromScore(newScore),
    events: [event, ...user.events].slice(0, 20),
    trend: newTrend,
    status,
    confidence: clamp(user.confidence + randInt(-1, 2), 70, 99),
  };
}

// Scripted insider-attack sequence for the simulation button
export const ATTACK_SEQUENCE: { type: EventType; label: string; detail: string; delta: number }[] = [
  {
    type: "unknown_device",
    label: "Unknown Device Detected",
    detail: "New device fingerprint used to authenticate — never seen in the last 180 days.",
    delta: 18,
  },
  {
    type: "midnight_login",
    label: "Off-hours Access",
    detail: "Session started at 02:14 local time, well outside normal working pattern.",
    delta: 14,
  },
  {
    type: "unusual_system",
    label: "Unusual System Access",
    detail: "Navigated directly to CUSTOMER_CORE schema, a system rarely touched by this role.",
    delta: 20,
  },
  {
    type: "priv_escalation",
    label: "Privilege Escalation Attempt",
    detail: "Attempted to grant self elevated export permissions on CUSTOMER_CORE.",
    delta: 22,
  },
  {
    type: "db_export",
    label: "Massive Database Export",
    detail: "61.3 GB exported from CUSTOMER_CORE to an external removable volume — 54x baseline.",
    delta: 30,
  },
];

export interface EngineState {
  users: PrivilegedUser[];
  alertsToday: number;
  isAttackRunning: boolean;
  lastEvent: { userId: string; event: RiskEvent } | null;
}

export function useVigilEngine() {
  const [users, setUsers] = useState<PrivilegedUser[]>(seedUsers);
  const [alertsToday, setAlertsToday] = useState(23);
  const [isAttackRunning, setIsAttackRunning] = useState(false);
  const [lastEvent, setLastEvent] = useState<{ userId: string; event: RiskEvent } | null>(null);
  const attackTimeouts = useRef<ReturnType<typeof setTimeout>[]>([]);

  // Ambient live ticking
  useEffect(() => {
    const interval = setInterval(() => {
      setUsers((prev) => {
        const idx = randInt(0, prev.length - 1);
        const target = prev[idx];
        // Skip users already locked, and don't tick every user every time (30% chance)
        if (target.status === "locked" || Math.random() > 0.35) return prev;
        const event = generateRandomEvent(target);
        const updated = applyEvent(target, event);
        setLastEvent({ userId: target.id, event });
        if (updated.riskScore >= 70 && target.riskScore < 70) {
          setAlertsToday((a) => a + 1);
        }
        const copy = [...prev];
        copy[idx] = updated;
        return copy;
      });
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const runAttackSimulation = useCallback((targetUserId: string) => {
    attackTimeouts.current.forEach(clearTimeout);
    attackTimeouts.current = [];
    setIsAttackRunning(true);

    // Reset target user to a plausible clean-ish baseline before the attack plays out
    setUsers((prev) =>
      prev.map((u) =>
        u.id === targetUserId
          ? {
              ...u,
              riskScore: 8,
              riskLevel: riskLevelFromScore(8),
              status: "active",
              trend: [...u.trend.slice(-7), 8],
            }
          : u
      )
    );

    ATTACK_SEQUENCE.forEach((step, i) => {
      const t = setTimeout(() => {
        setUsers((prev) => {
          const idx = prev.findIndex((u) => u.id === targetUserId);
          if (idx === -1) return prev;
          const target = prev[idx];
          const event: RiskEvent = {
            id: nextId(),
            userId: target.id,
            type: step.type,
            label: step.label,
            detail: step.detail,
            delta: step.delta,
            timestamp: new Date().toISOString(),
          };
          const updated = applyEvent(target, event);
          setLastEvent({ userId: target.id, event });
          setAlertsToday((a) => a + 1);
          const copy = [...prev];
          copy[idx] = updated;
          return copy;
        });
        if (i === ATTACK_SEQUENCE.length - 1) {
          setIsAttackRunning(false);
        }
      }, (i + 1) * 1400);
      attackTimeouts.current.push(t);
    });
  }, []);

  useEffect(() => {
    return () => attackTimeouts.current.forEach(clearTimeout);
  }, []);

  return { users, alertsToday, isAttackRunning, lastEvent, runAttackSimulation, setUsers };
}
