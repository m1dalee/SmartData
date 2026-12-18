"use client";

import { useState } from "react";
import Link from "next/link";
import type { TransactionRow } from "@/app/actions/transactions";
import type { Category } from "@/lib/db/schema";
import { formatCurrency } from "@/lib/format";
import { TransactionSheet } from "@/components/transactions/transaction-sheet";
import { ChevronRight } from "lucide-react";

export function RecentActivity({
  rows,
  categories,
}: {
  rows: TransactionRow[];
  categories: Category[];
}) {
  const [selected, setSelected] = useState<TransactionRow | null>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="divide-y divide-border">
        {rows.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">Aucune transaction.</p>
        ) : (
          rows.map((row) => (
            <button
              key={row.transaction.id}
              type="button"
              onClick={() => {
                setSelected(row);
                setOpen(true);
              }}
              className="flex w-full cursor-pointer items-center gap-3 py-3 text-left transition-colors first:pt-0 last:pb-0 hover:bg-white/[0.02]"
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                style={{ backgroundColor: row.category?.color ?? "#3f3f46" }}
              >
                {row.category?.name?.slice(0, 2).toUpperCase() ?? "?"}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium">{row.transaction.label}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {new Date(row.transaction.date).toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "short",
                  })}
                  {row.category ? ` · ${row.category.name}` : " · À classer"}
                </p>
              </div>
              <span
                className={`shrink-0 text-[13px] font-semibold ${
                  row.transaction.amount >= 0 ? "text-money-in" : "text-money-out"
                }`}
              >
                {formatCurrency(row.transaction.amount)}
              </span>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </button>
          ))
        )}
      </div>

      <div className="mt-4 text-center">
        <Link href="/transactions" className="text-[13px] font-medium text-[#b4a4ff] hover:underline">
          Voir tous les paiements →
        </Link>
      </div>

      <TransactionSheet row={selected} categories={categories} open={open} onOpenChange={setOpen} />
    </>
  );
}
