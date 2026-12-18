"use client";

import { Smartphone, Share, SquarePlus, Upload } from "lucide-react";

export function MobileImportGuide() {
  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-[#9f8afc]/20 bg-gradient-to-br from-[#9f8afc]/[0.09] via-[#0e0e10] to-[#7fd4f0]/[0.05] p-5">
        <div className="mb-3 flex items-center gap-2.5 text-[#b4a4ff]">
          <Smartphone className="h-5 w-5" />
          <h3 className="text-[15px] font-semibold tracking-[-0.02em]">Installer sur iPhone (30 s)</h3>
        </div>
        <ol className="space-y-2 text-sm text-muted-foreground">
          <li>
            <strong className="font-medium text-foreground">1.</strong> Ouvre SmartData dans{" "}
            <strong className="font-medium text-foreground">Safari</strong> (pas Chrome)
          </li>
          <li>
            <strong className="font-medium text-foreground">2.</strong> Touche{" "}
            <Share className="inline h-4 w-4 align-text-bottom" /> Partager en bas
          </li>
          <li>
            <strong className="font-medium text-foreground">3.</strong>{" "}
            <SquarePlus className="inline h-4 w-4 align-text-bottom" /> Sur l&apos;écran d&apos;accueil
          </li>
          <li>
            <strong className="font-medium text-foreground">4.</strong> L&apos;icône SmartData ouvre directement
            l&apos;import
          </li>
        </ol>
      </div>

      <div className="rounded-3xl border border-border bg-card p-5">
        <div className="mb-3 flex items-center gap-2.5">
          <Upload className="h-5 w-5 text-[#7fd4f0]" />
          <h3 className="text-[15px] font-semibold tracking-[-0.02em]">Export Crédit Agricole sur iPhone</h3>
        </div>
        <ol className="space-y-2 text-sm text-muted-foreground">
          <li>
            <strong className="font-medium text-foreground">1.</strong> App <strong className="font-medium text-foreground">Ma Banque</strong> ou{" "}
            <strong className="font-medium text-foreground">crédit-agricole.fr</strong> dans Safari
          </li>
          <li>
            <strong className="font-medium text-foreground">2.</strong> Compte courant →{" "}
            <strong className="font-medium text-foreground">Historique / Opérations</strong>
          </li>
          <li>
            <strong className="font-medium text-foreground">3.</strong> Exporter → <strong className="font-medium text-foreground">CSV</strong> (3 derniers
            mois suffisent)
          </li>
          <li>
            <strong className="font-medium text-foreground">4.</strong> Enregistrer dans <strong className="font-medium text-foreground">Fichiers</strong>
          </li>
          <li>
            <strong className="font-medium text-foreground">5.</strong> Revenir ici →{" "}
            <strong className="font-medium text-foreground">Choisir mon CSV</strong> → Fichiers → ton export
          </li>
        </ol>
        <p className="mt-3 text-xs text-muted-foreground">
          Astuce : coche <strong className="font-medium text-foreground">Ajouter sans remplacer</strong> pour une mise à jour hebdo rapide
          (seules les nouvelles lignes sont importées).
        </p>
      </div>
    </div>
  );
}
