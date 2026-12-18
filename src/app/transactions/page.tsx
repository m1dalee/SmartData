import { AppShell } from "@/components/app-shell";
import { TransactionForm } from "@/components/transactions/transaction-form";
import { TransactionsExplorer } from "@/components/transactions/transactions-explorer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AutoIdentifyButton } from "@/components/transactions/auto-identify-button";
import { getCategories, getTransactions, getUncategorizedCount } from "@/app/actions/transactions";
import { getUnknownPaymentCount } from "@/app/actions/categorize";
import Link from "next/link";

type PageProps = {
  searchParams: Promise<{ category?: string; q?: string; uncategorized?: string; id?: string }>;
};

export default async function TransactionsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const categories = await getCategories();
  const rows = await getTransactions(1000);
  const uncategorizedCount = await getUncategorizedCount();
  const unknownCount = await getUnknownPaymentCount();

  return (
    <AppShell
      title="Mes paiements"
      subtitle={`${rows.length} opérations · cliquez pour catégoriser`}
      action={
        uncategorizedCount > 0 ? (
          <Link
            href="/transactions?uncategorized=1"
            className="inline-flex items-center gap-2 rounded-full border border-[#ffb86b]/30 bg-[#ffb86b]/[0.08] px-4 py-2 text-[13px] font-medium text-[#ffd9a8] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl transition hover:bg-[#ffb86b]/15"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#ffb86b]" />
            {uncategorizedCount} à classer
          </Link>
        ) : undefined
      }
    >
      <div className="mx-auto max-w-4xl space-y-4">
        {unknownCount > 0 && <AutoIdentifyButton unknownCount={unknownCount} />}

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Ajouter manuellement</CardTitle>
          </CardHeader>
          <CardContent>
            <TransactionForm categories={categories} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tous vos paiements</CardTitle>
          </CardHeader>
          <CardContent>
            <TransactionsExplorer
              rows={rows}
              categories={categories}
              initialCategory={params.category}
              initialSearch={params.q ?? ""}
              uncategorizedOnly={params.uncategorized === "1"}
              initialTransactionId={params.id ? Number.parseInt(params.id, 10) : undefined}
            />
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
