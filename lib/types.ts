export type RiskLevel = "safe" | "watch" | "elevated" | "high" | "critical";

export type EventType =
  | "login"
  | "unknown_device"
  | "new_country"
  | "midnight_login"
  | "db_export"
  | "priv_escalation"
  | "failed_command"
  | "unusual_system"
  | "mfa_challenge"
  | "session_locked"
  | "soc_notified"
  | "logout";

export interface RiskEvent {
  id: string;
  userId: string;
  type: EventType;
  label: string;
  delta: number;
  timestamp: string; // ISO
  detail: string;
}

export interface PrivilegedUser {
  id: string;
  name: string;
  role: string;
  department: string;
  avatarSeed: string;
  location: string;
  device: string;
  loginTime: string;
  riskScore: number;
  riskLevel: RiskLevel;
  status: "active" | "mfa_pending" | "locked" | "closed";
  confidence: number;
  events: RiskEvent[];
  trend: number[]; // last N risk score points
}

export interface QuantumAsset {
  id: string;
  name: string;
  type: string;
  encryption: string;
  status: "quantum_safe" | "quantum_vulnerable" | "migrating";
  recommendation: string;
  migrationProgress: number;
}

export interface CopilotMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
