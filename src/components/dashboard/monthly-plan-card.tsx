"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  ChevronDown,
  CreditCard,
  PiggyBank,
  Settings2,
  Wallet,
} from "lucide-react";
import {
  updateMonthlyBudgetSettings,
  updateProvisionalCardSpending,
} from "@/app/actions/monthly-plan";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { formatCurrency } from "@/lib/format";
import type { MonthlyPlan } from "@/lib/monthly-plan";

export function MonthlyPlanCard(plan: MonthlyPlan) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [editingCard, setEditingCard] = useState(false);
  const [salaryInput, setSalaryInput] = useState(String(plan.monthlySalaryNet));
  const [voucherInput, setVoucherInput] = useState(String(plan.mealVoucherAmount));
  const [savingsInput, setSavingsInput] = useState(String(plan.monthlySavingsTarget));
  const [paydayStartInput, setPaydayStartInput] = useState(String(plan.paydayStartDay));
  const [paydayEndInput, setPaydayEndInput] = useState(String(plan.paydayEndDay));
  const [cardInput, setCardInput] = useState(
    String(plan.cardSpending.cardManualOverride ?? (plan.cardSpending.cardProvisional || "")),
  );

  const { cardSpending } = plan;
  const remaining = plan.remainingBeforePayday;
  const remainingPositive = remaining >= 0;
  const spentPercent =
    plan.spendingEnvelope > 0
      ? Math.min(100, (plan.expenses / plan.spendingEnvelope) * 100)
      : 0;

  const cardAmount =
    cardSpending.cardManualOverride ??
    (cardSpending.cardSettled > 0
      ? cardSpending.cardSettled
      : cardSpending.cardProvisional > 0
        ? cardSpending.cardProvisional
        : null);

  const paydayHint = plan.isPaydayWindow
    ? "Fenêtre de paye"
    : plan.daysUntilPayday === 0
      ? `Paye : ${plan.nextPaydayLabel}`
      : `Paye dans ${plan.daysUntilPayday} j · ${plan.nextPaydayLabel}`;

  const handleSaveSettings = () => {
    const formData = new FormData();
    formData.set("monthlySalaryNet", salaryInput);
    formData.set("mealVoucherAmount", voucherInput);
    formData.set("monthlySavingsTarget", savingsInput);
    formData.set("paydayStartDay", paydayStartInput);
    formData.set("paydayEndDay", paydayEndInput);
    formData.set("provisionalCardSpending", cardInput);
    startTransition(async () => {
      const result = await updateMonthlyBudgetSettings(formData);
      if (result.success) setSettingsOpen(false);
      router.refresh();
    });
  };

  const handleSaveCard = () => {
    const formData = new FormData();
    formData.set("provisionalCardSpending", cardInput);
    startTransition(async () => {
      await updateProvisionalCardSpending(formData);
      setEditingCard(false);
      router.refresh();
    });
  };

  return (
    <article className="animate-fade-up relative overflow-hidden rounded-3xl border border-border bg-[#0e0e10]">
      <div className="pointer-events-none absolute -top-24 right-0 h-56 w-56 rounded-full bg-[#9f8afc]/20 blur-[90px]" />
      <div className="pointer-events-none absolute -top-10 right-28 h-40 w-40 rounded-full bg-[#7fd4f0]/10 blur-[80px]" />
      <div className="pointer-events-none absolute top-0 -right-10 h-40 w-40 rounded-full bg-[#ff8a6c]/10 blur-[80px]" />

      <div className="relative border-b border-border px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
            Budget · {plan.payCycleLabel}
          </p>
          <span className="rounded-full border border-[#26262a] bg-white/[0.03] px-3 py-1 text-xs font-medium text-muted-foreground">
            {paydayHint}
          </span>
        </div>
      </div>

      <div className="relative space-y-6 px-5 py-6 sm:px-6 sm:py-7">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              {remainingPositive ? "Reste à vivre avant la paye" : "Dépassement"}
            </p>
            <p
              className={`mt-2 text-5xl leading-none font-semibold tracking-[-0.05em] sm:text-6xl ${
                remainingPositive ? "text-foreground" : "text-money-out"
              }`}
            >
              {formatCurrency(Math.abs(remaining))}
            </p>
          </div>
          <div className="w-full sm:max-w-xs">
            <div className="mb-2 flex justify-between text-xs text-muted-foreground">
              <span>Enveloppe consommée</span>
              <span>{spentPercent.toFixed(0)} %</span>
            </div>
            <Progress
              value={spentPercent}
              className={`h-2 bg-white/10 ${plan.isOverBudget ? "[&>div]:bg-[#ff8a6c]" : ""}`}
            />
            <p className="mt-2 text-right text-xs text-muted-foreground">
              {formatCurrency(plan.expenses)} / {formatCurrency(plan.spendingEnvelope)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-2xl border border-border bg-[#0a0a0b] p-3 text-center sm:p-4">
            <Wallet className="mx-auto h-4 w-4 text-[#7fd4f0]" />
            <p className="mt-2 text-[10px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
              À vivre
            </p>
            <p className="mt-1 text-base font-semibold tracking-tight text-foreground sm:text-lg">
              {formatCurrency(plan.spendingEnvelope)}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-[#0a0a0b] p-3 text-center sm:p-4">
            <PiggyBank className="mx-auto h-4 w-4 text-[#b4a4ff]" />
            <p className="mt-2 text-[10px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
              Épargne
            </p>
            <p className="mt-1 text-base font-semibold tracking-tight text-foreground sm:text-lg">
              {formatCurrency(plan.monthlySavingsTarget)}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-[#0a0a0b] p-3 text-center sm:p-4">
            <CreditCard className="mx-auto h-4 w-4 text-[#ffb08f]" />
            <p className="mt-2 text-[10px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
              Carte CB
            </p>
            <p className="mt-1 text-base font-semibold tracking-tight text-foreground sm:text-lg">
              {cardAmount != null ? formatCurrency(cardAmount) : "—"}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {editingCard ? (
            <div className="flex flex-1 gap-2">
              <Input
                type="number"
                min="0"
                step="1"
                value={cardInput}
                onChange={(e) => setCardInput(e.target.value)}
                placeholder="Prévisionnel app CA"
              />
              <Button size="sm" onClick={handleSaveCard} disabled={pending} className="h-10 shrink-0">
                OK
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setEditingCard(false)}
                className="h-10 shrink-0"
              >
                Annuler
              </Button>
            </div>
          ) : (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setEditingCard(true)}
              className="h-10 w-full sm:w-auto"
            >
              <CreditCard className="h-4 w-4" />
              {cardAmount != null ? "Modifier en cours carte" : "Saisir en cours carte"}
            </Button>
          )}

          <button
            type="button"
            onClick={() => setSettingsOpen((o) => !o)}
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full px-3 text-sm font-medium text-muted-foreground transition hover:bg-white/5 hover:text-foreground"
          >
            <Settings2 className="h-4 w-4" />
            Réglages salaire & paye
            <ChevronDown
              className={`h-4 w-4 transition ${settingsOpen ? "rotate-180" : ""}`}
            />
          </button>
        </div>

        {settingsOpen && (
          <div className="rounded-2xl border border-border bg-[#0a0a0b] p-4">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <label className="space-y-1.5 text-xs text-muted-foreground">
                <span>Salaire net (€)</span>
                <Input
                  type="number"
                  min="0"
                  step="10"
                  value={salaryInput}
                  onChange={(e) => setSalaryInput(e.target.value)}
                />
              </label>
              <label className="space-y-1.5 text-xs text-muted-foreground">
                <span>Tickets resto (€)</span>
                <Input
                  type="number"
                  min="0"
                  step="10"
                  value={voucherInput}
                  onChange={(e) => setVoucherInput(e.target.value)}
                />
              </label>
              <label className="space-y-1.5 text-xs text-muted-foreground">
                <span>Épargne / mois (€)</span>
                <Input
                  type="number"
                  min="0"
                  step="50"
                  value={savingsInput}
                  onChange={(e) => setSavingsInput(e.target.value)}
                />
              </label>
              <label className="space-y-1.5 text-xs text-muted-foreground">
                <span>Paye du (jour)</span>
                <Input
                  type="number"
                  min="1"
                  max="28"
                  value={paydayStartInput}
                  onChange={(e) => setPaydayStartInput(e.target.value)}
                />
              </label>
              <label className="space-y-1.5 text-xs text-muted-foreground">
                <span>Paye au (jour)</span>
                <Input
                  type="number"
                  min="1"
                  max="28"
                  value={paydayEndInput}
                  onChange={(e) => setPaydayEndInput(e.target.value)}
                />
              </label>
            </div>
            <div className="mt-4 flex gap-2">
              <Button size="sm" onClick={handleSaveSettings} disabled={pending}>
                {pending ? "Enregistrement…" : "Enregistrer"}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setSettingsOpen(false)}
              >
                Fermer
              </Button>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
