"use client";

import { Eye, Search, Bell, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export function Header({
  search,
  onSearch,
}: {
  search: string;
  onSearch: (v: string) => void;
}) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-hairline bg-void/80 px-6 py-4 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-electric to-cyan shadow-glow-cyan">
          <Eye className="h-5 w-5 text-void" strokeWidth={2.5} />
          <motion.span
            className="absolute inset-0 rounded-xl border border-cyan"
            animate={{ scale: [1, 1.4], opacity: [0.6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          />
        </div>
        <div>
          <h1 className="font-display text-lg font-bold leading-none tracking-tight text-ink">
            VIGIL <span className="text-gradient-cyan">AI</span>
          </h1>
          <p className="text-[11px] font-mono text-ink-faint">Privileged Access Monitoring</p>
        </div>
      </div>

      <div className="relative hidden max-w-md flex-1 md:block">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
        <input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search privileged users, roles, devices…"
          className="w-full rounded-xl border border-hairline bg-panel py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-faint focus:border-cyan/50 focus:outline-none"
        />
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-2 rounded-full border border-risk-safe/30 bg-risk-safe/10 px-3 py-1.5 sm:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-risk-safe opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-risk-safe" />
          </span>
          <span className="font-mono text-xs text-risk-safe">LIVE MONITORING</span>
        </div>
        <button className="relative text-ink-muted hover:text-ink">
          <Bell className="h-5 w-5" />
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-risk-critical" />
        </button>
        <div className="flex items-center gap-2 rounded-full border border-hairline bg-panel px-3 py-1.5">
          <ShieldCheck className="h-4 w-4 text-cyan" />
          <span className="text-xs font-medium text-ink-muted">SOC Analyst</span>
        </div>
      </div>
    </header>
  );
}
