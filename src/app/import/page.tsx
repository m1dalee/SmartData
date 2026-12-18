import { Suspense } from "react";
import { AppShell } from "@/components/app-shell";
import { CsvImportForm } from "@/components/import/csv-import-form";
import { MobileImportGuide } from "@/components/import/mobile-import-guide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getImportStats } from "@/app/actions/import";
import { isEphemeralServerlessDatabase } from "@/lib/db";

export default async function ImportPage() {
  const stats = await getImportStats();
  const ephemeralDb = isEphemeralServerlessDatabase();

  return (
    <AppShell
      title="Import banque"
      subtitle="CSV Crédit Agricole · ~1 min depuis l'iPhone"
    >
      <div className="mx-auto max-w-3xl space-y-4">
        {ephemeralDb && (
          <div className="rounded-3xl border border-[#ff8a6c]/30 bg-[#ff8a6c]/[0.09] px-5 py-4 text-sm text-[#ffd2c6] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl">
            <p className="font-semibold">Base non persistante sur Vercel</p>
            <p className="mt-1 text-[#f0b8a8]">
              Turso n&apos;est pas configuré : tes imports peuvent disparaître après un redémarrage.
              Vercel → projet smartdata → intégration <strong>Turso</strong> → redeploy.
            </p>
          </div>
        )}
        <Card>
          <CardHeader>
            <CardTitle>Importer mon CSV</CardTitle>
          </CardHeader>
          <CardContent>
            <Suspense fallback={<p className="text-sm text-muted-foreground">Chargement…</p>}>
              <CsvImportForm {...stats} />
            </Suspense>
          </CardContent>
        </Card>

        <MobileImportGuide />

        <Card>
          <CardHeader>
            <CardTitle>Routine hebdo (2 min)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>
              <strong className="font-medium text-foreground">Lundi ou vendredi :</strong> export CA → import
              SmartData → mets à jour le prévisionnel carte dans le budget.
            </p>
            <p>
              Coche <strong className="font-medium text-foreground">Ajouter sans remplacer</strong> pour ne pas tout réimporter à chaque
              fois.
            </p>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
