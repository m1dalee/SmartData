"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatMonthLabel, shiftMonth } from "@/lib/format";

export function MonthPicker({ month }: { month: string }) {
  const prev = shiftMonth(month, -1);
  const next = shiftMonth(month, 1);

  return (
    <div className="flex items-center gap-0.5 rounded-full border border-border bg-card p-1 text-foreground">
      <Link
        href={`/?month=${prev}`}
        aria-label="Mois précédent"
        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition hover:bg-[#1c1c1f] hover:text-foreground"
      >
        <ChevronLeft className="h-4 w-4" />
      </Link>
      <span className="min-w-[132px] px-2 text-center text-[13px] font-semibold capitalize sm:min-w-[152px]">
        {formatMonthLabel(month)}
      </span>
      <Link
        href={`/?month=${next}`}
        aria-label="Mois suivant"
        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition hover:bg-[#1c1c1f] hover:text-foreground"
      >
        <ChevronRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
