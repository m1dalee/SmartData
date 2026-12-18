import { Lightbulb, TrendingDown, TrendingUp } from "lucide-react";
import { formatCurrency } from "@/lib/format";
import type { DashboardStats, Insight } from "@/lib/types";

function InsightIcon({ type }: { type: Insight["type"] }) {
  if (type === "positive") return <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-money-in" />;
  if (type === "negative") return <TrendingDown className="mt-0.5 h-4 w-4 shrink-0 text-money-out" />;
  return <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#b4a4ff]" />;
}

export function InsightsPanel({
  insights,
  averages,
}: {
  insights: Insight[];
  averages: DashboardStats["averages"];
}) {
  return (
    <article className="animate-fade-up rounded-3xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-4">
        <h2 className="text-[15px] font-semibold tracking-[-0.02em]">Analyses</h2>
        <p className="mt-0.5 text-[13px] text-muted-foreground">Résumé intelligent de votre mois</p>
      </div>

      <div className="mb-4 grid grid-cols-3 gap-2 rounded-2xl border border-border bg-[#0a0a0b] p-3 text-center">
        <div>
          <p className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
            Moy. revenus
          </p>
          <p className="mt-1 text-[13px] font-semibold text-money-in">
            {formatCurrency(averages.monthlyIncome)}
          </p>
        </div>
        <div>
          <p className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
            Moy. dépenses
          </p>
          <p className="mt-1 text-[13px] font-semibold text-money-out">
            {formatCurrency(averages.monthlyExpenses)}
          </p>
        </div>
        <div>
          <p className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
            Moy. épargne
          </p>
          <p className="mt-1 text-[13px] font-semibold text-[#b4a4ff]">
            {formatCurrency(averages.monthlySavings)}
          </p>
        </div>
      </div>

      {insights.length === 0 ? (
        <p className="text-sm text-muted-foreground">Pas assez de données pour générer des analyses.</p>
      ) : (
        <div className="space-y-2.5">
          {insights.map((insight, i) => (
            <div
              key={i}
              className="flex gap-3 rounded-2xl border border-border bg-[#0a0a0b] p-3.5"
            >
              <InsightIcon type={insight.type} />
              <div>
                <p className="text-[13px] font-medium text-foreground">{insight.title}</p>
                <p className="mt-0.5 text-[13px] leading-relaxed text-muted-foreground">
                  {insight.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}
