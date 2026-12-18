import Link from "next/link";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatRelativeImportDate } from "@/lib/format";

type Props = {
  importedCount: number;
  lastImportedAt: string | null;
  /** Turso connecté mais table vide — l’app lit bien la base */
  tursoConnected?: boolean;
  databaseHost?: string | null;
};

export function ImportReminderBanner({
  importedCount,
  lastImportedAt,
  tursoConnected = false,
  databaseHost,
}: Props) {
  const needsImport = importedCount === 0;
  const stale =
    !needsImport &&
    lastImportedAt &&
    Date.now() - new Date(lastImportedAt).getTime() > 7 * 24 * 60 * 60 * 1000;

  if (!needsImport && !stale) return null;

  return (
    <div className="rounded-3xl border border-[#ffb86b]/25 bg-[#ffb86b]/[0.08] px-5 py-4 text-[#ffe3c2] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl sm:flex sm:items-center sm:justify-between sm:gap-4">
      <div className="flex gap-3">
        <Upload className="mt-0.5 h-5 w-5 shrink-0 text-[#ffb86b]" />
        <div className="text-sm">
          {needsImport ? (
            <>
              <p className="font-semibold text-[#fff1dd]">
                {tursoConnected ? "Base connectée, mais vide" : "Importez votre CSV pour démarrer"}
              </p>
              <p className="mt-0.5 text-[#e8c9a4]">
                {tursoConnected ? (
                  <>
                    L&apos;app interroge Turso ({databaseHost ?? "base configurée"}) —{" "}
                    <strong>0 transaction</strong> pour l&apos;instant. Réimportez votre CSV (1 min).
                    Si vous aviez déjà importé, vérifiez dans Vercel/Turso que l&apos;URL pointe vers
                    la bonne base.
                  </>
                ) : (
                  <>Export Crédit Agricole → Fichiers → import ici (1 min).</>
                )}
              </p>
            </>
          ) : (
            <>
              <p className="font-semibold text-[#fff1dd]">Mise à jour conseillée</p>
              <p className="mt-0.5 text-[#e8c9a4]">
                Dernier import {formatRelativeImportDate(lastImportedAt!)} — réimportez pour le
                prévisionnel carte et les nouvelles dépenses.
              </p>
            </>
          )}
        </div>
      </div>
      <Button asChild size="sm" className="mt-3 w-full sm:mt-0 sm:w-auto">
        <Link href="/import">Importer</Link>
      </Button>
    </div>
  );
}
