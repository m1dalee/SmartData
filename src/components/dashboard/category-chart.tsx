"use client";

import Link from "next/link";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { formatCurrency } from "@/lib/format";
import type { CategoryBreakdown } from "@/lib/types";

export function CategoryChart({
  data,
  income,
  expenses,
}: {
  data: CategoryBreakdown[];
  income: number;
  expenses: number;
}) {
  const top = data.slice(0, 5);

  return (
    <article className="animate-fade-up stagger-3 flex h-full flex-col rounded-3xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[15px] font-semibold tracking-[-0.02em]">Mon budget</h2>
          <p className="mt-0.5 text-[13px] text-muted-foreground">Répartition du mois</p>
        </div>
        <Link
          href="/budgets"
          className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground transition hover:border-[#2a2a2f] hover:text-foreground"
        >
          Gérer
        </Link>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-2xl border border-border bg-[#0a0a0b] px-4 py-3">
          <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">Mes revenus</p>
          <p className="mt-1 font-semibold tracking-tight text-money-in">{formatCurrency(income)}</p>
        </div>
        <div className="rounded-2xl border border-border bg-[#0a0a0b] px-4 py-3">
          <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">Mes dépenses</p>
          <p className="mt-1 font-semibold tracking-tight text-money-out">{formatCurrency(expenses)}</p>
        </div>
      </div>

      {top.length === 0 ? (
        <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
          Aucune dépense ce mois-ci.
        </div>
      ) : (
        <div className="grid flex-1 items-center gap-4 sm:grid-cols-[1fr_1.1fr]">
          <div className="relative mx-auto h-48 w-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={top}
                  dataKey="total"
                  nameKey="categoryName"
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={86}
                  paddingAngle={3}
                  cornerRadius={6}
                  strokeWidth={0}
                >
                  {top.map((entry) => (
                    <Cell key={entry.categoryId} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  cursor={false}
                  formatter={(value) => [`${Number(value).toLocaleString("fr-FR")} €`, ""]}
                  contentStyle={{
                    borderRadius: 16,
                    border: "1px solid #26262a",
                    background: "#141416",
                    color: "#f5f5f7",
                    boxShadow: "0 24px 48px -24px rgba(0,0,0,0.9)",
                    fontSize: 12,
                  }}
                  itemStyle={{ color: "#f5f5f7" }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[10px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
                Total
              </span>
              <span className="mt-0.5 text-base font-semibold tracking-tight text-foreground">
                {formatCurrency(expenses)}
              </span>
            </div>
          </div>

          <ul className="space-y-1">
            {top.map((cat) => (
              <li key={cat.categoryId}>
                <Link
                  href={`/transactions?category=${cat.categoryId}`}
                  className="flex items-center justify-between gap-2 rounded-xl px-2 py-2 transition hover:bg-white/[0.04]"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                    <span className="truncate text-[13px] font-medium">{cat.categoryName}</span>
                  </span>
                  <span className="shrink-0 text-[13px] font-semibold tabular-nums text-foreground">
                    {formatCurrency(cat.total)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
