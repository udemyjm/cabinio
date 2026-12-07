"use client";

import { useRef, useState, useTransition } from "react";
import type { DraftResult } from "@/app/espace/ai-actions";
import { CopyButton } from "@/components/CopyButton";
import { DOC_TYPES } from "@/lib/app";
import { btnGhost, btnPrimary, field } from "@/lib/ui";

type Props = {
  action: (formData: FormData) => void | Promise<void>;
  doc: { type: string; title: string; notes: string; content: string };
  /** Absent tant que la génération IA n'est pas configurée. */
  generate?: (input: { type: string; title: string; notes: string }) => Promise<DraftResult>;
};

export function DocumentForm({ action, doc, generate }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);

  function onGenerate() {
    if (!generate || !formRef.current) return;
    if (contentRef.current?.value.trim() && !window.confirm("Remplacer le brouillon actuel ?")) return;
    const data = new FormData(formRef.current);
    const input = {
      type: String(data.get("type")),
      title: String(data.get("title")),
      notes: String(data.get("notes")),
    };
    setStatus(null);
    startTransition(async () => {
      try {
        const result = await generate(input);
        if (result.ok && contentRef.current) contentRef.current.value = result.text;
        setStatus(result);
      } catch {
        setStatus({ ok: false, message: "La génération a échoué. Réessayez dans un instant." });
      }
    });
  }

  return (
    <form ref={formRef} action={action} className="mt-8 max-w-3xl space-y-6">
      <div className="grid gap-5 sm:grid-cols-[1fr_2fr]">
        <div>
          <label htmlFor="type" className="block font-medium">
            Type de document
          </label>
          <select id="type" name="type" defaultValue={doc.type} className={field}>
            {Object.entries(DOC_TYPES).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="title" className="block font-medium">
            Titre
          </label>
          <input id="title" name="title" required maxLength={200} defaultValue={doc.title} className={field} />
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="block font-medium">
          Vos notes
        </label>
        <textarea id="notes" name="notes" rows={8} defaultValue={doc.notes} className={field} />
      </div>

      {generate && (
        <div>
          <button type="button" className={btnPrimary} onClick={onGenerate} disabled={pending}>
            {pending ? "Génération en cours…" : "Générer le brouillon"}
          </button>
          <p className="mt-2 text-sm text-muted">
            En générant, le nom du dossier, le titre et vos notes sont envoyés à Groq (États-Unis). N’y laissez
            que ce que vous êtes autorisé à transmettre ; remplacez si besoin les noms par des initiales.{" "}
            <a href="/confidentialite" target="_blank" className="underline underline-offset-4">
              En savoir plus
            </a>
          </p>
          <p role="status" className={`mt-2 text-sm ${status?.ok === false ? "text-[#8a2f1d]" : "text-sapin-deep"}`}>
            {status?.message}
          </p>
        </div>
      )}

      <div>
        <label htmlFor="content" className="block font-medium">
          Brouillon
        </label>
        <p className="mt-1 text-sm text-muted">
          {generate ? "" : "La génération automatique n’est pas encore disponible : rédigez ou collez votre texte ici. "}
          Un brouillon doit toujours être relu et validé par vos soins avant envoi ; il ne constitue pas un avis
          juridique ou comptable.
        </p>
        <textarea
          id="content"
          name="content"
          ref={contentRef}
          rows={14}
          defaultValue={doc.content}
          className={field}
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="submit" className={generate ? btnGhost : btnPrimary} disabled={pending}>
          Enregistrer
        </button>
        <CopyButton getText={() => contentRef.current?.value ?? ""} />
      </div>
    </form>
  );
}
