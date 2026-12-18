import Link from "next/link";
import { CheckCircle2, CloudSun, Sun, Tags } from "lucide-react";
import type { Insight } from "@/lib/types";

export function StatusTiles({
  insights,
  uncategorizedCount,
}: {
  insights: Insight[];
  uncategorizedCount: number;
}) {
  const negative = insights.filter((i) => i.type === "negative").length;
  const ForecastIcon = negative > 0 ? CloudSun : Sun;
  const forecastText =
    negative > 0
      ? `${negative} point${negative > 1 ? "s" : ""} nécessite${negative > 1 ? "nt" : ""} votre attention`
      : "Vos finances sont au beau fixe";

  return (
    <div className="animate-fade-up stagger-2 grid gap-3 sm:grid-cols-2">
      <article className="rounded-3xl border border-border bg-card p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[15px] font-semibold tracking-[-0.02em]">Mes prévisions</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">{forecastText}</p>
          </div>
          <ForecastIcon
            className={`h-9 w-9 shrink-0 animate-soft-pulse ${
              negative > 0 ? "text-[#ffb86b]" : "text-[#7fd4f0]"
            }`}
          />
        </div>
        {insights[0] ? (
          <p className="mt-4 line-clamp-2 rounded-2xl border border-border bg-[#0a0a0b] px-4 py-3 text-[13px] text-muted-foreground">
            <span className="font-semibold text-foreground">{insights[0].title}</span>
            {" — "}
            {insights[0].description}
          </p>
        ) : (
          <p className="mt-4 text-sm text-muted-foreground">
            Plus de données = meilleures prévisions.
          </p>
        )}
      </article>

      <Link
        href={uncategorizedCount > 0 ? "/transactions?uncategorized=1" : "/transactions"}
        className="group rounded-3xl border border-border bg-card p-5 transition hover:border-[#2a2a2f] hover:bg-[#101013]"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[15px] font-semibold tracking-[-0.02em]">À catégoriser</h2>
            {uncategorizedCount > 0 ? (
              <p className="mt-1.5 text-sm text-muted-foreground">
                <span className="text-aurora text-[26px] leading-none font-semibold tracking-[-0.04em]">
                  {uncategorizedCount}
                </span>{" "}
                opération{uncategorizedCount > 1 ? "s" : ""} à classer
              </p>
            ) : (
              <p className="mt-1.5 text-sm text-muted-foreground">Tout est catégorisé</p>
            )}
          </div>
          {uncategorizedCount > 0 ? (
            <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-border bg-[#0a0a0b] text-[#b4a4ff]">
              <Tags className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#f5f5f7] px-1 text-[10px] font-bold text-[#09090b]">
                {uncategorizedCount}
              </span>
            </span>
          ) : (
            <CheckCircle2 className="h-9 w-9 text-money-in" />
          )}
        </div>
        <p className="mt-4 text-xs font-medium text-muted-foreground transition group-hover:text-foreground">
          Voir les paiements →
        </p>
      </Link>
    </div>
  );
}
