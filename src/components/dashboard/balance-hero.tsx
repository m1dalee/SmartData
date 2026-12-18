import { ArrowDownRight, ArrowUpRight, PiggyBank } from "lucide-react";
import { formatCurrency, formatPercent } from "@/lib/format";
import type { DashboardStats } from "@/lib/types";

type Props = Pick<
  DashboardStats,
  | "totalBalance"
  | "totalSavingsIsManual"
  | "income"
  | "expenses"
  | "savings"
  | "savingsRate"
  | "comparison"
>;

function Delta({ value, invert }: { value: number; invert?: boolean }) {
  if (Math.abs(value) < 1) return null;
  const isGood = invert ? value < 0 : value > 0;
  return (
    <span className={`text-xs font-medium ${isGood ? "text-money-in" : "text-money-out"}`}>
      {formatPercent(value)} vs mois dernier
    </span>
  );
}

export function BalanceHero({
  totalBalance,
  totalSavingsIsManual,
  income,
  expenses,
  savings,
  savingsRate,
  comparison,
}: Props) {
  return (
    <div className="animate-fade-up grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <article className="relative overflow-hidden rounded-3xl border border-border bg-card p-5">
        <div className="pointer-events-none absolute -top-10 -right-8 h-28 w-28 rounded-full bg-[#9f8afc]/20 blur-3xl" />
        <p className="text-[13px] font-medium text-muted-foreground">Épargne totale</p>
        <p className="mt-3 text-[32px] leading-none font-semibold tracking-[-0.045em] text-foreground sm:text-4xl">
          {formatCurrency(Math.max(0, totalBalance))}
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          {totalSavingsIsManual ? "Objectif 30 000 € · suivi automatique" : "À renseigner sur l'objectif 30K"}
        </p>
      </article>

      <article className="rounded-3xl border border-border bg-card p-5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#86e3c6]/10 text-money-in">
            <ArrowUpRight className="h-4 w-4" />
          </span>
          <span className="text-[13px] font-medium text-muted-foreground">Revenus</span>
        </div>
        <p className="mt-4 text-[26px] leading-none font-semibold tracking-[-0.04em] text-foreground">
          {formatCurrency(income)}
        </p>
        <div className="mt-2.5 min-h-4">
          <Delta value={comparison.incomeDelta} />
        </div>
      </article>

      <article className="rounded-3xl border border-border bg-card p-5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ff8a6c]/10 text-money-out">
            <ArrowDownRight className="h-4 w-4" />
          </span>
          <span className="text-[13px] font-medium text-muted-foreground">Dépenses</span>
        </div>
        <p className="mt-4 text-[26px] leading-none font-semibold tracking-[-0.04em] text-foreground">
          {formatCurrency(expenses)}
        </p>
        <div className="mt-2.5 min-h-4">
          <Delta value={comparison.expensesDelta} invert />
        </div>
      </article>

      <article className="rounded-3xl border border-border bg-card p-5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#9f8afc]/12 text-[#b4a4ff]">
            <PiggyBank className="h-4 w-4" />
          </span>
          <span className="text-[13px] font-medium text-muted-foreground">Épargne du mois</span>
        </div>
        <p className="mt-4 text-[26px] leading-none font-semibold tracking-[-0.04em] text-foreground">
          {formatCurrency(savings)}
        </p>
        <div className="mt-2.5 min-h-4">
          {savingsRate > 0 ? (
            <p className="text-xs text-muted-foreground">{savingsRate.toFixed(0)} % du revenu</p>
          ) : null}
        </div>
      </article>
    </div>
  );
}
