"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { FileUp } from "lucide-react";
import { clearImportedTransactions, importBankCsv } from "@/app/actions/import";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { formatRelativeImportDate } from "@/lib/format";

type ImportStats = {
  importedCount: number;
  lastImportedAt: string | null;
  latestTransactionDate: string | null;
};

export function CsvImportForm({
  importedCount,
  lastImportedAt,
  latestTransactionDate,
}: ImportStats) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [messageTone, setMessageTone] = useState<"success" | "info" | "error">("success");
  const [pending, startTransition] = useTransition();
  const [clearPending, startClearTransition] = useTransition();

  useEffect(() => {
    if (searchParams.get("shared") === "1") {
      setMessage(
        searchParams.get("success") === "1"
          ? "CSV reçu et importé depuis le partage."
          : "Impossible d'importer le fichier partagé. Utilisez « Choisir mon CSV ».",
      );
      setMessageTone(searchParams.get("success") === "1" ? "success" : "error");
    }
  }, [searchParams]);

  const submitImport = (form: HTMLFormElement) => {
    const formData = new FormData(form);
    startTransition(async () => {
      const result = await importBankCsv(formData);
      setMessage(result.message);
      setMessageTone(result.alreadyImported ? "info" : result.success ? "success" : "error");
      if (result.success && result.imported > 0) {
        form.reset();
        setSelectedFileName(null);
      }
      router.refresh();
    });
  };

  return (
    <div className="space-y-6">
      {importedCount > 0 ? (
        <div className="rounded-2xl border border-[#86e3c6]/20 bg-[#86e3c6]/[0.07] px-4 py-3 text-sm text-[#d7f7ee] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl">
          <p>
            <strong>{importedCount}</strong> transaction(s) en base.
          </p>
          {lastImportedAt && (
            <p className="mt-1 text-[#a9dccd]">
              Dernier import : {formatRelativeImportDate(lastImportedAt)}
              {latestTransactionDate ? ` · données jusqu'au ${latestTransactionDate}` : ""}
            </p>
          )}
          <Link href="/" className="mt-2 inline-block font-medium text-money-in underline underline-offset-4">
            Voir le tableau de bord
          </Link>
        </div>
      ) : (
        <p className="glass-subtle rounded-2xl px-4 py-3 text-sm text-muted-foreground">
          Importez un CSV Crédit Agricole pour alimenter votre budget et votre objectif 30K.
        </p>
      )}

      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          submitImport(e.currentTarget);
        }}
      >
        <div className="space-y-3">
          <Label htmlFor="file" className="text-[15px] font-semibold text-foreground">
            Fichier CSV
          </Label>

          <input
            ref={fileInputRef}
            id="file"
            name="file"
            type="file"
            accept=".csv,.CSV,text/csv,text/comma-separated-values"
            required
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              setSelectedFileName(file?.name ?? null);
            }}
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="glass group flex w-full cursor-pointer flex-col items-center gap-3 rounded-3xl border-dashed border-white/15 px-4 py-10 text-center transition hover:border-[#9f8afc]/50 hover:bg-[#9f8afc]/[0.05] active:scale-[0.995]"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-aurora text-[#09090b] shadow-[0_12px_44px_-12px_rgba(159,138,252,0.7)] transition-transform duration-200 group-hover:scale-105">
              <FileUp className="h-6 w-6" />
            </span>
            <span className="text-base font-semibold tracking-tight text-foreground">
              Choisir mon CSV
            </span>
            <span className="text-sm text-muted-foreground">
              {selectedFileName ?? "Depuis Fichiers, Mail ou Drive"}
            </span>
          </button>

          <p className="text-xs text-muted-foreground">
            Par défaut, le nouveau CSV <strong className="font-medium text-foreground">remplace</strong> l&apos;ancien import.
          </p>
        </div>

        <label className="glass-subtle flex cursor-pointer items-start gap-3 rounded-2xl p-4 text-sm">
          <input type="checkbox" name="keepExisting" className="mt-0.5 h-4 w-4 rounded accent-[#9f8afc]" />
          <span>
            <strong className="font-medium text-foreground">Ajouter sans remplacer</strong>
            <span className="mt-0.5 block text-muted-foreground">
              Idéal pour une mise à jour hebdo : seules les nouvelles lignes sont importées.
            </span>
          </span>
        </label>

        <Button
          type="submit"
          variant="gradient"
          disabled={pending}
          size="lg"
          className="h-12 w-full text-[15px]"
        >
          {pending
            ? "Import en cours..."
            : importedCount > 0
              ? "Mettre à jour"
              : "Importer"}
        </Button>

        {message && (
          <p
            className={`text-sm whitespace-pre-wrap ${
              messageTone === "success"
                ? "text-money-in"
                : messageTone === "info"
                  ? "text-[#7fd4f0]"
                  : "text-money-out"
            }`}
          >
            {message}
          </p>
        )}
      </form>

      {importedCount > 0 && (
        <div className="border-t border-border pt-4">
          <Button
            type="button"
            variant="outline"
            disabled={clearPending}
            onClick={() => {
              if (
                !window.confirm(
                  "Supprimer toutes les transactions importées ? Cette action est définitive sur Turso.",
                )
              ) {
                return;
              }
              startClearTransition(async () => {
                const result = await clearImportedTransactions();
                setMessage(result.message);
                setMessageTone("info");
                router.refresh();
              });
            }}
          >
            {clearPending ? "Suppression..." : "Supprimer les imports"}
          </Button>
        </div>
      )}
    </div>
  );
}
