"use client";

import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatCurrency, formatShortMonth } from "@/lib/format";
import type { MonthlySummary } from "@/lib/types";

export function SpendingChart({ data }: { data: MonthlySummary[] }) {
  const last6 = data.slice(-6);
  const chartData = last6.map((item) => ({
    ...item,
    label: formatShortMonth(item.month),
    spent: item.expenses,
    saved: Math.max(0, item.savings),
  }));

  const avgSavings =
    last6.length > 0 ? last6.reduce((s, m) => s + m.savings, 0) / last6.length : 0;
  const hasData = last6.some((m) => m.income > 0 || m.expenses > 0);

  return (
    <article className="animate-fade-up stagger-4 flex h-full flex-col rounded-3xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-1 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[15px] font-semibold tracking-[-0.02em]">Mon épargne</h2>
          <p className="mt-0.5 text-[13px] text-muted-foreground">6 derniers mois</p>
        </div>
        <div className="text-right">
          <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">Moyenne / mois</p>
          <p
            className={`mt-0.5 text-lg font-semibold tracking-tight ${
              avgSavings >= 0 ? "text-money-in" : "text-money-out"
            }`}
          >
            {formatCurrency(avgSavings)}
          </p>
        </div>
      </div>

      <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-money-out" /> Dépenses
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#9f8afc]" /> Épargne
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-0.5 w-3 rounded bg-[#7fd4f0]" /> Tendance
        </span>
      </div>

      <div className="mt-3 h-[240px] flex-1">
        {!hasData ? (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            Importez vos transactions pour voir l&apos;épargne.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData} margin={{ top: 8, right: 4, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="spentBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff9d7f" />
                  <stop offset="100%" stopColor="#ff8a6c" stopOpacity={0.45} />
                </linearGradient>
                <linearGradient id="savedBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a99bff" />
                  <stop offset="100%" stopColor="#6d5bd0" stopOpacity={0.55} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1c1c1f" vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 11, fill: "#71717a" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#71717a" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
                width={36}
              />
              <Tooltip
                cursor={{ fill: "rgba(255,255,255,0.04)" }}
                formatter={(value, name) => [
                  `${Number(value).toLocaleString("fr-FR")} €`,
                  name === "spent" ? "Dépenses" : name === "saved" ? "Épargne" : "Tendance",
                ]}
                contentStyle={{
                  borderRadius: 16,
                  border: "1px solid #26262a",
                  background: "#141416",
                  color: "#f5f5f7",
                  boxShadow: "0 24px 48px -24px rgba(0,0,0,0.9)",
                  fontSize: 12,
                }}
                labelStyle={{ color: "#a1a1aa", marginBottom: 4 }}
                itemStyle={{ color: "#f5f5f7" }}
              />
              <Bar dataKey="spent" stackId="a" fill="url(#spentBar)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="saved" stackId="a" fill="url(#savedBar)" radius={[6, 6, 0, 0]} />
              <Line
                type="monotone"
                dataKey="savings"
                stroke="#7fd4f0"
                strokeWidth={2.5}
                dot={{ r: 2.5, fill: "#7fd4f0", strokeWidth: 0 }}
                activeDot={{ r: 4, fill: "#7fd4f0", strokeWidth: 0 }}
                name="trend"
              />
            </ComposedChart>
          </ResponsiveContainer>
        )}
      </div>
    </article>
  );
}
