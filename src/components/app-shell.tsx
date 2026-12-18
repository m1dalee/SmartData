"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeftRight,
  LayoutDashboard,
  PiggyBank,
  RefreshCw,
  Upload,
} from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Synthèse", icon: LayoutDashboard },
  { href: "/transactions", label: "Paiements", icon: ArrowLeftRight },
  { href: "/import", label: "Import", icon: Upload },
  { href: "/budgets", label: "Budgets", icon: PiggyBank },
];

type AppShellProps = {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
};

export function AppShell({ title, subtitle, action, children }: AppShellProps) {
  const pathname = usePathname();

  return (
    <div className="relative flex min-h-screen text-foreground">
      {/* Ambient aurora backdrop (donne de la matière au verre) */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black">
        <div className="animate-aurora-1 absolute -top-[22%] -right-[12%] h-[620px] w-[620px] rounded-full bg-[#7fd4f0]/16 blur-[150px]" />
        <div className="animate-aurora-2 absolute top-[6%] left-[20%] h-[560px] w-[560px] rounded-full bg-[#9f8afc]/20 blur-[160px]" />
        <div className="animate-aurora-3 absolute -bottom-[18%] left-[36%] h-[540px] w-[540px] rounded-full bg-[#ff8a6c]/12 blur-[160px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.05),transparent_55%)]" />
      </div>

      {/* Desktop sidebar */}
      <aside className="sticky top-0 z-40 hidden h-screen w-[248px] shrink-0 flex-col border-r border-white/[0.08] bg-black/35 px-5 py-6 shadow-[inset_-1px_0_0_rgba(255,255,255,0.04)] backdrop-blur-2xl lg:flex">
        <Link href="/" className="flex items-start gap-0.5 px-2" aria-label="SmartData">
          <span className="font-heading text-[22px] leading-none font-bold tracking-[-0.045em] text-foreground drop-shadow-[0_1px_8px_rgba(255,255,255,0.15)]">
            SmartData
          </span>
          <span className="mt-0.5 text-[9px] font-semibold text-muted-foreground">TM</span>
        </Link>

        <nav className="mt-10 flex flex-1 flex-col gap-1">
          <p className="mb-3 px-3 text-[10px] font-semibold tracking-[0.2em] text-[#5c5c64] uppercase">
            Mon argent
          </p>
          {links.map(({ href, label, icon: Icon }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  active
                    ? "bg-white/[0.08] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.18),inset_0_0_0_1px_rgba(255,255,255,0.06),0_10px_24px_-16px_rgba(0,0,0,0.8)] backdrop-blur-xl"
                    : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground",
                )}
              >
                <Icon
                  className={cn(
                    "h-[18px] w-[18px] transition-colors",
                    active ? "text-foreground" : "text-[#6b6b73] group-hover:text-foreground",
                  )}
                  strokeWidth={active ? 2.2 : 1.8}
                />
                {label}
                {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-aurora" />}
              </Link>
            );
          })}
        </nav>

        {/* Bottom callout */}
        <div className="glass mt-6 rounded-3xl p-4">
          <p className="text-[11px] font-medium text-muted-foreground">Routine hebdo</p>
          <p className="mt-1 text-sm leading-snug font-semibold tracking-tight">
            Mettre à jour vos paiements
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            Export Crédit Agricole en CSV, ~1 min depuis l&apos;iPhone.
          </p>
          <Link
            href="/import"
            className="mt-3.5 inline-flex h-9 w-full items-center justify-center gap-2 rounded-full bg-[#f5f5f7] text-[13px] font-semibold text-[#09090b] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_12px_30px_-14px_rgba(255,255,255,0.35)] transition hover:bg-white active:scale-[0.98]"
          >
            <Upload className="h-3.5 w-3.5" />
            Ouvrir l&apos;import
          </Link>
        </div>
      </aside>

      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <header className="border-b border-white/[0.06] bg-black/20 backdrop-blur-2xl">
          <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-4 py-5 sm:px-6 sm:py-7 lg:flex-row lg:items-end lg:justify-between lg:px-10">
            <div className="min-w-0">
              <p className="text-[11px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
                SmartData
              </p>
              <h1 className="mt-2 truncate text-[32px] leading-none font-semibold tracking-[-0.045em] text-foreground drop-shadow-[0_2px_20px_rgba(255,255,255,0.12)] sm:text-[40px] lg:text-[44px]">
                {title}
              </h1>
              {subtitle ? (
                <p className="mt-2.5 text-sm text-muted-foreground">{subtitle}</p>
              ) : null}
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {action}
              <button
                type="button"
                onClick={() => window.location.reload()}
                aria-label="Actualiser"
                className="glass-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition hover:bg-white/10 hover:text-foreground active:scale-95"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pt-5 pb-28 sm:px-6 sm:pt-7 lg:px-10 lg:pb-12">
          {children}
        </main>

        {/* Mobile bottom nav */}
        <nav className="fixed inset-x-0 bottom-0 z-40 flex gap-1 border-t border-white/10 bg-black/40 px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl lg:hidden">
          {links.map(({ href, label, icon: Icon }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex flex-1 flex-col items-center gap-1 rounded-2xl py-2 text-[10px] font-medium transition-colors",
                  active
                    ? "bg-white/[0.09] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.18),inset_0_0_0_1px_rgba(255,255,255,0.05)]"
                    : "text-muted-foreground",
                )}
              >
                <Icon
                  className={cn("h-5 w-5", active && "scale-105")}
                  strokeWidth={active ? 2.2 : 1.8}
                />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
