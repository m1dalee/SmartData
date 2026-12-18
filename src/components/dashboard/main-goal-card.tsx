"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { setMainGoalTotalSavings } from "@/app/actions/main-goal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/format";
import type { MainGoalSnapshot } from "@/lib/savings-goal";
import { Progress } from "@/components/ui/progress";
import { Target } from "lucide-react";

export function MainGoalCard({
  currentAmount,
  targetAmount,
  progress,
  remaining,
  startingAmount,
  periodSavings,
  monthlySavings,
  savingsTransfersInPeriod,
  livretDeposits,
  livretWithdrawals,
  livretNetInPeriod,
  needsBaseline,
}: MainGoalSnapshot) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [editing, setEditing] = useState(false);
  const [totalInput, setTotalInput] = useState(String(currentAmount > 0 ? currentAmount : 4000));

  useEffect(() => {
    if (needsBaseline && !editing) {
      setEditing(true);
    }
  }, [needsBaseline, editing]);

  const displayAmount = Math.max(0, currentAmount);
  const clampedProgress = Math.min(100, Math.max(0, progress));

  const handleSaveTotal = () => {
    const formData = new FormData();
    formData.set("totalSavings", totalInput);
    startTransition(async () => {
      await setMainGoalTotalSavings(formData);
      setEditing(false);
      router.refresh();
    });
  };

  return (
    <article className="glass animate-fade-up stagger-6 relative overflow-hidden rounded-3xl p-5 sm:p-6">
      <div className="pointer-events-none absolute -top-12 -right-10 h-36 w-36 rounded-full bg-[#9f8afc]/15 blur-3xl" />

      <div className="relative space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-aurora text-[#09090b]">
              <Target className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[13px] font-medium text-muted-foreground">Objectif épargne</p>
              <h2 className="text-xl font-semibold tracking-[-0.03em]">30 000 €</h2>
            </div>
          </div>
          <div className="text-right">
            <p className="text-aurora text-3xl leading-none font-semibold tracking-[-0.04em]">
              {clampedProgress.toFixed(1)} %
            </p>
            <p className="mt-1 text-xs text-muted-foreground">Total épargne</p>
          </div>
        </div>

        <div className="space-y-2">
          <Progress value={clampedProgress} className="h-2.5" />
          <div className="flex justify-between text-sm">
            <span className="font-medium text-money-in">
              {formatCurrency(displayAmount)} épargnés
            </span>
            <span className="text-muted-foreground">Objectif {formatCurrency(targetAmount)}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="glass-subtle rounded-2xl p-3.5">
            <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
              Épargne ce mois
            </p>
            <p
              className={`mt-1 text-lg font-semibold tracking-tight ${
                monthlySavings >= 0 ? "text-money-in" : "text-money-out"
              }`}
            >
              {formatCurrency(monthlySavings)}
            </p>
          </div>
          <div className="glass-subtle rounded-2xl p-3.5">
            <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
              Depuis vos imports
            </p>
            <p
              className={`mt-1 text-lg font-semibold tracking-tight ${
                periodSavings >= 0 ? "text-money-in" : "text-money-out"
              }`}
            >
              {formatCurrency(periodSavings)}
            </p>
          </div>
        </div>

        {livretDeposits > 0 && (
          <div className="rounded-2xl border border-[#7fd4f0]/20 bg-[#7fd4f0]/[0.07] p-3.5 text-xs text-[#cfeef8] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
            <p>
              Virements Livret détectés :{" "}
              <strong>{formatCurrency(livretDeposits)}</strong> vers ton Livret
              {livretWithdrawals > 0 && (
                <>
                  , <strong>{formatCurrency(livretWithdrawals)}</strong> revenus
                </>
              )}
              .
            </p>
            <p className="mt-1 text-[#9cccdb]">
              Net période : {formatCurrency(livretNetInPeriod)} — le solde Livret (ex. 4 000 €) n&apos;est
              pas dans le CSV, indique-le ci-dessous.
            </p>
          </div>
        )}

        {remaining > 0 ? (
          <p className="text-sm text-muted-foreground">
            Plus que <strong className="font-semibold text-foreground">{formatCurrency(remaining)}</strong>{" "}
            pour les 30K
          </p>
        ) : (
          <p className="text-sm font-semibold text-money-in">Objectif 30 000 € atteint !</p>
        )}

        <div className="space-y-2 glass-subtle rounded-2xl p-3.5">
          {needsBaseline && (
            <div className="rounded-xl border border-[#ffb86b]/25 bg-[#ffb86b]/10 p-3 text-sm text-[#ffe3c2] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
              Ton Livret n&apos;apparaît pas dans le CSV du compte courant. Indique ton{" "}
              <strong>solde épargne total</strong> (ex. 4 000 €) pour un suivi correct.
            </div>
          )}

          {editing ? (
            <div className="space-y-2.5">
              <label className="text-[13px] font-medium text-[#d4d4d8]">
                Mon épargne totale (Livret + LDD…)
              </label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={totalInput}
                  onChange={(e) => setTotalInput(e.target.value)}
                  placeholder="Ex: 4000"
                />
                <Button size="sm" onClick={handleSaveTotal} disabled={pending} className="h-10 shrink-0">
                  Enregistrer
                </Button>
              </div>
            </div>
          ) : (
            <Button variant="outline" size="sm" onClick={() => setEditing(true)} className="h-auto py-2 text-left whitespace-normal">
              Mon épargne totale : {formatCurrency(displayAmount)} — corriger
            </Button>
          )}

          {startingAmount > 0 && (
            <p className="text-xs text-muted-foreground">
              Dont {formatCurrency(startingAmount)} déjà épargnés avant le suivi CSV +{" "}
              {formatCurrency(periodSavings)} calculés depuis l&apos;import
            </p>
          )}

          {savingsTransfersInPeriod > 0 && livretDeposits === 0 && (
            <p className="text-xs text-muted-foreground">
              Versements épargne détectés : {formatCurrency(savingsTransfersInPeriod)}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
