"use client";

import { useEffect, useMemo, useState } from "react";
import type { TransactionRow } from "@/app/actions/transactions";
import type { Category } from "@/lib/db/schema";
import { formatCurrency } from "@/lib/format";
import { TransactionSheet } from "@/components/transactions/transaction-sheet";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { AlertCircle, ChevronRight, Search } from "lucide-react";

type Props = {
  rows: TransactionRow[];
  categories: Category[];
  initialCategory?: string;
  initialSearch?: string;
  uncategorizedOnly?: boolean;
  initialTransactionId?: number;
};

type GroupMode = "date" | "category";

export function TransactionsExplorer({
  rows,
  categories,
  initialCategory,
  initialSearch = "",
  uncategorizedOnly = false,
  initialTransactionId,
}: Props) {
  const [search, setSearch] = useState(initialSearch);
  const [categoryFilter, setCategoryFilter] = useState(initialCategory ?? "all");
  const [showUncategorized, setShowUncategorized] = useState(uncategorizedOnly);
  const [groupMode, setGroupMode] = useState<GroupMode>("date");
  const [selected, setSelected] = useState<TransactionRow | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const uncategorizedCount = rows.filter((r) => !r.transaction.categoryId).length;

  const filtered = useMemo(() => {
    return rows.filter(({ transaction, category }) => {
      if (showUncategorized && transaction.categoryId) return false;
      if (categoryFilter !== "all" && String(transaction.categoryId) !== categoryFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        if (!transaction.label.toLowerCase().includes(q) && !category?.name.toLowerCase().includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [rows, search, categoryFilter, showUncategorized]);

  const grouped = useMemo(() => {
    const groups = new Map<string, TransactionRow[]>();

    for (const row of filtered) {
      let key: string;
      if (groupMode === "category") {
        key = row.category?.name ?? "Non catégorisé";
      } else {
        key = new Date(row.transaction.date).toLocaleDateString("fr-FR", {
          month: "long",
          year: "numeric",
        });
      }
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(row);
    }

    return [...groups.entries()];
  }, [filtered, groupMode]);

  const openRow = (row: TransactionRow) => {
    setSelected(row);
    setSheetOpen(true);
  };

  useEffect(() => {
    if (!initialTransactionId) return;
    const row = rows.find((r) => r.transaction.id === initialTransactionId);
    if (row) openRow(row);
  }, [initialTransactionId, rows]);

  return (
    <>
      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Rechercher un paiement..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="glass-pill inline-flex shrink-0 self-start rounded-full p-1 sm:self-auto">
            <button
              type="button"
              onClick={() => setGroupMode("date")}
              className={cn(
                "cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors",
                groupMode === "date"
                  ? "bg-[#f5f5f7] text-[#09090b]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Par mois
            </button>
            <button
              type="button"
              onClick={() => setGroupMode("category")}
              className={cn(
                "cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors",
                groupMode === "category"
                  ? "bg-[#f5f5f7] text-[#09090b]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Par catégorie
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setCategoryFilter("all");
              setShowUncategorized(false);
            }}
            className={cn(
              "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
              categoryFilter === "all" && !showUncategorized
                ? "border-transparent bg-[#f5f5f7] text-[#09090b]"
                : "border-white/10 bg-white/[0.03] text-muted-foreground backdrop-blur-xl hover:bg-white/[0.07] hover:text-foreground",
            )}
          >
            Tous ({rows.length})
          </button>
          {uncategorizedCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setShowUncategorized(true);
                setCategoryFilter("all");
              }}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                showUncategorized
                  ? "border-transparent bg-[#ffb86b] text-[#1a1208]"
                  : "border-[#ffb86b]/25 bg-[#ffb86b]/[0.06] text-[#ffd9a8] hover:bg-[#ffb86b]/12",
              )}
            >
              <AlertCircle className="h-3 w-3" />
              Non catégorisés ({uncategorizedCount})
            </button>
          )}
          {categories.map((cat) => {
            const count = rows.filter((r) => r.transaction.categoryId === cat.id).length;
            if (count === 0) return null;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCategoryFilter(String(cat.id));
                  setShowUncategorized(false);
                }}
                className={cn(
                  "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  categoryFilter === String(cat.id) && !showUncategorized
                    ? "border-transparent text-white"
                    : "border-white/10 bg-white/[0.03] text-muted-foreground backdrop-blur-xl hover:bg-white/[0.07] hover:text-foreground",
                )}
                style={
                  categoryFilter === String(cat.id) && !showUncategorized
                    ? { backgroundColor: cat.color, borderColor: cat.color }
                    : undefined
                }
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>

        <p className="text-[13px] text-muted-foreground">
          {filtered.length} paiement(s) · Cliquez sur une ligne pour identifier la catégorie
        </p>

        {filtered.length === 0 ? (
          <p className="py-12 text-center text-sm text-muted-foreground">
            Aucun paiement ne correspond à vos filtres.
          </p>
        ) : (
          <div className="space-y-6">
            {grouped.map(([groupName, groupRows]) => {
              const groupTotal = groupRows.reduce((s, r) => s + r.transaction.amount, 0);
              return (
                <div key={groupName}>
                  <div className="mb-2 flex items-center justify-between px-1">
                    <h3 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      {groupName}
                    </h3>
                    <span
                      className={`text-[13px] font-medium ${
                        groupTotal >= 0 ? "text-money-in" : "text-money-out"
                      }`}
                    >
                      {formatCurrency(groupTotal)}
                    </span>
                  </div>
                  <div className="glass-subtle divide-y divide-white/[0.06] overflow-hidden rounded-2xl">
                    {groupRows.map((row) => (
                      <button
                        key={row.transaction.id}
                        type="button"
                        onClick={() => openRow(row)}
                        className="flex w-full cursor-pointer items-center gap-3 p-4 text-left transition-colors hover:bg-white/[0.04]"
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
                            {new Date(row.transaction.date).toLocaleDateString("fr-FR")}
                            {!row.category && (
                              <Badge
                                variant="outline"
                                className="ml-2 border-[#ffb86b]/30 bg-[#ffb86b]/[0.08] text-[#ffd9a8]"
                              >
                                À classer
                              </Badge>
                            )}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 text-[13px] font-semibold ${
                            row.transaction.amount >= 0 ? "text-money-in" : "text-money-out"
                          }`}
                        >
                          {formatCurrency(row.transaction.amount)}
                        </span>
                        <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <TransactionSheet
        row={selected}
        categories={categories}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
      />
    </>
  );
}
