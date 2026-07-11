"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Atom,
  Workflow,
  Siren,
  BarChart3,
  Building2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "SOC Dashboard", icon: LayoutDashboard },
  { href: "/#sessions", label: "Sessions", icon: Users },
  { href: "/#predictive", label: "Predictive Risk", icon: BarChart3 },
  { href: "/#quantum", label: "Quantum Readiness", icon: Atom },
  { href: "/#response", label: "Response Workflow", icon: Workflow },
  { href: "/#attack", label: "Attack Simulation", icon: Siren },
  { href: "/executive", label: "Executive View", icon: Building2 },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="sticky top-[65px] hidden h-[calc(100vh-65px)] w-56 shrink-0 flex-col gap-1 border-r border-hairline bg-void/60 p-4 lg:flex">
      {items.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:bg-panel-light hover:text-ink",
              active && "bg-panel-light text-cyan"
            )}
          >
            <Icon className="h-4 w-4" />
            {item.label}
          </Link>
        );
      })}
      <div className="mt-auto rounded-xl border border-hairline bg-panel p-3">
        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-faint">System Status</p>
        <p className="mt-1 text-xs text-risk-safe">All engines nominal</p>
      </div>
    </aside>
  );
}
