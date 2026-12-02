"use client";

import { useRef } from "react";
import { CopyButton } from "@/components/CopyButton";
import { DOC_TYPES } from "@/lib/app";
import { btnPrimary, field } from "@/lib/ui";

type Props = {
  action: (formData: FormData) => void | Promise<void>;
  doc: { type: string; title: string; notes: string; content: string };
};

export function DocumentForm({ action, doc }: Props) {
  const contentRef = useRef<HTMLTextAreaElement>(null);

  return (
    <form action={action} className="mt-8 max-w-3xl space-y-6">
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

      <div>
        <label htmlFor="content" className="block font-medium">
          Brouillon
        </label>
        <p className="mt-1 text-sm text-muted">
          La génération automatique n’est pas encore disponible : rédigez ou collez votre texte ici. Un
          brouillon doit toujours être relu et validé par vos soins avant envoi ; il ne constitue pas un avis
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
        <button type="submit" className={btnPrimary}>
          Enregistrer
        </button>
        <CopyButton getText={() => contentRef.current?.value ?? ""} />
      </div>
    </form>
  );
}
