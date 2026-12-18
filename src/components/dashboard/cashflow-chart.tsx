"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatCurrency, formatShortMonth } from "@/lib/format";
import type { MonthlySummary } from "@/lib/types";

const tooltipStyle = {
  borderRadius: 16,
  border: "1px solid #26262a",
  background: "#141416",
  color: "#f5f5f7",
  boxShadow: "0 24px 48px -24px rgba(0,0,0,0.9)",
  fontSize: 12,
};

export function CashflowChart({ data }: { data: MonthlySummary[] }) {
  const last6 = data.slice(-6);
  const chartData = last6.map((item) => ({
    ...item,
    label: formatShortMonth(item.month),
    balance: item.income - item.expenses,
  }));

  const hasData = last6.some((m) => m.income > 0 || m.expenses > 0);
  const best = chartData.reduce(
    (acc, m) => (m.savings > acc.savings ? m : acc),
    chartData[0] ?? { month: "", savings: 0, label: "" },
  );
  const worst = chartData.reduce(
    (acc, m) => (m.savings < acc.savings ? m : acc),
    chartData[0] ?? { month: "", savings: 0, label: "" },
  );

  return (
    <article className="animate-fade-up stagger-5 rounded-3xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-[15px] font-semibold tracking-[-0.02em]">Total de mes comptes</h2>
          <p className="mt-0.5 text-[13px] text-muted-foreground">Évolution de l&apos;épargne mensuelle</p>
        </div>
        {hasData ? (
          <div className="flex gap-6 text-sm">
            <div>
              <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">Meilleur mois</p>
              <p className="mt-0.5 text-lg font-semibold tracking-tight text-money-in">
                {formatCurrency(best.savings)}
              </p>
              <p className="text-xs text-muted-foreground">{best.label}</p>
            </div>
            <div>
              <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">Plus mauvais mois</p>
              <p className="mt-0.5 text-lg font-semibold tracking-tight text-money-out">
                {formatCurrency(worst.savings)}
              </p>
              <p className="text-xs text-muted-foreground">{worst.label}</p>
            </div>
          </div>
        ) : null}
      </div>

      <div className="h-[260px]">
        {!hasData ? (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            Importez vos transactions pour voir l&apos;évolution.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="cashflowBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a99bff" />
                  <stop offset="100%" stopColor="#51459e" stopOpacity={0.55} />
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
                width={40}
              />
              <Tooltip
                cursor={{ fill: "rgba(255,255,255,0.04)" }}
                formatter={(value) => [`${Number(value).toLocaleString("fr-FR")} €`, "Épargne"]}
                contentStyle={tooltipStyle}
                labelStyle={{ color: "#a1a1aa", marginBottom: 4 }}
                itemStyle={{ color: "#f5f5f7" }}
              />
              <Bar dataKey="savings" name="Épargne" radius={[8, 8, 2, 2]} fill="url(#cashflowBar)" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </article>
  );
}
