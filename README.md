# VIGIL AI

**Explainable AI-powered Privileged Access Monitoring System for Banks**

A hackathon MVP that continuously monitors privileged banking sessions (DBAs, sysadmins,
security engineers, contractors), scores behavioral risk in real time, explains *why*
a score changed in plain language, and shows how the organization would respond
automatically — all the way up to an executive risk view and a post-quantum
cryptography readiness module.

No backend. No real data. Everything runs client-side against a realistic mock
event stream, so it's safe to demo live.

---

## ✨ Features

| # | Module | What it shows |
|---|--------|----------------|
| 1 | **SOC Dashboard** | Active sessions, high-risk sessions, average risk, alerts today, quantum-ready/vulnerable asset counts |
| 2 | **Live Risk Engine** | Background ticker generates realistic behavioral events every few seconds and updates each user's score |
| 3 | **Explainable AI Panel** | Every score is broken into weighted, human-readable reasons (`+30 Database Export`, `+26 New Location`…) with a model confidence % |
| 4 | **Behaviour Timeline** | Chronological visual trail of a session: login → command execution → access → export → risk spike |
| 5 | **AI Copilot** | Rule-based chat assistant that answers questions ("Why is Akash risky?", "Summarize today's incidents") using the live event data — no external API required |
| 6 | **Predictive Risk** | Recent trend + forward-projected forecast line and a modeled 24h insider-compromise probability |
| 7 | **Quantum Readiness** | Per-asset encryption inventory (RSA-2048, ECDHE…), quantum-safe vs. vulnerable status, CRYSTALS-Kyber/Dilithium migration recommendations, fleet readiness score |
| 8 | **Automated Response Workflow** | Visual staged response: Monitor → Request MFA (risk ≥ 70) → Lock Session (≥ 85) → Notify SOC (≥ 95) |
| 9 | **Attack Simulation** | "Launch Insider Attack" button plays a scripted database-exfiltration scenario against any user and watches the whole system react live |
| 10 | **Executive View** | CEO-level risk gauge, estimated financial impact, compliance score, business risk by department |

---

## 🧱 Tech Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **TailwindCSS** (custom cybersecurity design tokens, dark mode, glassmorphism)
- **Framer Motion** for micro-interactions and live-data animation
- **Recharts** for the area / line / radial charts
- **Lucide Icons**
- 100% client-side mock data — nothing to deploy, no API keys, no database

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open the app
# http://localhost:3000        -> SOC Dashboard
# http://localhost:3000/executive -> Executive View
```

Requires Node.js 18.17+.

### Build for production

```bash
npm run build
npm run start
```

---

## 🗂 Project Structure

```
vigil-ai/
├── app/
│   ├── layout.tsx            # Root layout, fonts, metadata
│   ├── globals.css           # Design tokens, glass utilities
│   ├── page.tsx              # SOC Dashboard (main screen)
│   └── executive/
│       └── page.tsx          # Executive / CEO view
├── components/
│   ├── ui/                   # Card, Badge, Button, Progress primitives
│   └── dashboard/
│       ├── Header.tsx
│       ├── Sidebar.tsx
│       ├── StatCard.tsx
│       ├── SessionTable.tsx
│       ├── ExplainPanel.tsx
│       ├── BehaviorTimeline.tsx
│       ├── FleetRiskChart.tsx
│       ├── PredictiveRisk.tsx
│       ├── QuantumModule.tsx
│       ├── ResponseWorkflow.tsx
│       ├── AttackSimulation.tsx
│       └── Copilot.tsx
├── lib/
│   ├── types.ts               # Shared TS types
│   ├── mockData.ts            # Seed users, quantum assets, executive metrics
│   ├── riskEngine.ts          # Event pool, scoring math, live tick + attack simulation hook
│   ├── copilotEngine.ts       # Rule-based Q&A over live session/event data
│   └── utils.ts                # cn(), risk level/color mapping, formatters
├── tailwind.config.ts
└── package.json
```

---

## 🧠 Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                          BROWSER (Client)                        │
│                                                                    │
│   ┌───────────────┐      ┌────────────────────┐                  │
│   │  Seed Mock     │      │   Event Pool        │                 │
│   │  Users/Assets  │      │  (weighted random    │                │
│   │  (lib/mockData)│      │   behavior templates)│                 │
│   └───────┬────────┘      └──────────┬──────────┘                │
│           │                          │                            │
│           ▼                          ▼                            │
│      ┌─────────────────────────────────────┐                     │
│      │        useVigilEngine() hook         │                     │
│      │  • ticks every 4.5s → random event    │                    │
│      │  • applies delta → new risk score     │                    │
│      │  • recomputes level/status/confidence │                    │
│      │  • runs scripted attack sequences     │                    │
│      └───────────────────┬───────────────────┘                   │
│                           │  users[] (live state)                 │
│           ┌───────────────┼────────────────────┐                  │
│           ▼               ▼                    ▼                  │
│   SessionTable      ExplainPanel        BehaviorTimeline           │
│   FleetRiskChart     PredictiveRisk      ResponseWorkflow          │
│   QuantumModule      AttackSimulation    Executive View            │
│                           │                                        │
│                           ▼                                        │
│                  ┌─────────────────┐                              │
│                  │  Copilot Engine  │  ← reads same users[] state  │
│                  │ (rule-based NLU) │                              │
│                  └─────────────────┘                              │
└──────────────────────────────────────────────────────────────────┘
```

All state lives in a single React hook (`useVigilEngine`) at the dashboard root, so
every module — table, charts, explainability panel, copilot, executive view — reacts
to the same live stream of events without a backend or websocket.

---

## 🔭 Future Improvements

- Replace the rule-based Copilot with a real LLM call (e.g. Claude via the Anthropic API), grounded on the same structured event JSON already in `lib/mockData.ts` / `lib/riskEngine.ts`.
- Swap the client-side risk engine for a real behavioral model (isolation forest / autoencoder on UEBA features) served from a backend, with the current weighted-event model kept as an explainability layer on top.
- Persist sessions and events to a real datastore (Postgres/Timescale) and stream live events over WebSockets instead of a client interval.
- Wire the Automated Response Workflow to real IAM/PAM actions (step-up MFA via Okta/Duo, session termination via CyberArk/BeyondTrust, SOC paging via PagerDuty).
- Expand the Quantum Readiness module to ingest a real cryptographic asset inventory (via a CBOM scan) instead of a static mock list.
- Role-based views (SOC analyst vs. CISO vs. auditor) with audit-log export for regulators.
- Add authentication and per-bank tenant isolation for a real multi-tenant SaaS deployment.

---

## ⚠️ Disclaimer

This is a hackathon prototype. All users, events, financial figures, and asset names
are synthetic demo data. No real banking systems, customer data, or credentials are
involved.
