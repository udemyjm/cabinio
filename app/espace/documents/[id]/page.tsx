import Link from "next/link";
import { notFound } from "next/navigation";
import { ConfirmButton } from "@/components/ConfirmButton";
import { DocumentForm } from "@/components/DocumentForm";
import { aiEnabled } from "@/lib/ai/config";
import { formatDate } from "@/lib/app";
import { createClient } from "@/lib/supabase/server";
import { btnDanger } from "@/lib/ui";
import { deleteDocument, updateDocument } from "../../actions";
import { generateDraft } from "../../ai-actions";

// La génération peut prendre quelques dizaines de secondes.
export const maxDuration = 60;

export default async function DocumentPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ enregistre?: string }>;
}) {
  const { id } = await params;
  const { enregistre } = await searchParams;
  const supabase = await createClient();

  const { data: doc } = await supabase
    .from("documents")
    .select("id,dossier_id,type,title,notes,content,created_at,updated_at")
    .eq("id", id)
    .maybeSingle();
  if (!doc) notFound();

  const { data: dossier } = await supabase
    .from("dossiers")
    .select("id,name")
    .eq("id", doc.dossier_id)
    .maybeSingle();

  return (
    <>
      <p className="text-sm">
        <Link href="/espace" className="text-sapin-deep underline underline-offset-4">
          Mes dossiers
        </Link>
        {dossier && (
          <>
            {" / "}
            <Link href={`/espace/dossiers/${dossier.id}`} className="text-sapin-deep underline underline-offset-4">
              {dossier.name}
            </Link>
          </>
        )}
      </p>
      <h1 className="mt-3 font-serif text-4xl leading-tight">{doc.title}</h1>
      <p className="mt-2 text-sm text-muted">
        Créé le {formatDate(doc.created_at)} · modifié le {formatDate(doc.updated_at)}
      </p>

      {enregistre && (
        <p role="status" className="mt-6 max-w-3xl rounded-md border border-sapin/30 bg-sapin-soft px-4 py-3 text-sapin-deep">
          Enregistré.
        </p>
      )}

      <DocumentForm
        action={updateDocument.bind(null, id)}
        doc={doc}
        generate={aiEnabled() ? generateDraft.bind(null, id) : undefined}
      />

      <form action={deleteDocument.bind(null, id, doc.dossier_id)} className="mt-12 border-t border-line pt-8">
        <p className="mb-3 max-w-xl text-sm text-muted">
          Ce document est à vous : vous pouvez le supprimer à tout moment, définitivement.
        </p>
        <ConfirmButton className={btnDanger} message="Supprimer ce document ? Cette action est définitive.">
          Supprimer le document
        </ConfirmButton>
      </form>
    </>
  );
}
