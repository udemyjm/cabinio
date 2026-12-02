import Link from "next/link";
import { notFound } from "next/navigation";
import { ConfirmButton } from "@/components/ConfirmButton";
import { DOC_TYPES, formatDate, isDocType } from "@/lib/app";
import { createClient } from "@/lib/supabase/server";
import { btnDanger, btnGhost, btnPrimary, field } from "@/lib/ui";
import { createDocument, deleteDossier, renameDossier } from "../../actions";

export default async function DossierPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: dossier } = await supabase
    .from("dossiers")
    .select("id,name,created_at")
    .eq("id", id)
    .maybeSingle();
  if (!dossier) notFound();

  const { data: docs } = await supabase
    .from("documents")
    .select("id,type,title,created_at")
    .eq("dossier_id", id)
    .order("created_at", { ascending: false });
  const documents = (docs ?? []) as { id: string; type: string; title: string; created_at: string }[];

  return (
    <>
      <p className="text-sm">
        <Link href="/espace" className="text-sapin-deep underline underline-offset-4">
          Mes dossiers
        </Link>
      </p>
      <h1 className="mt-3 font-serif text-4xl leading-tight">{dossier.name}</h1>
      <p className="mt-2 text-sm text-muted">Créé le {formatDate(dossier.created_at)}</p>

      {/* Historique */}
      <section className="mt-12" aria-labelledby="historique">
        <h2 id="historique" className="font-serif text-2xl">
          Historique
        </h2>
        {documents.length === 0 ? (
          <p className="mt-4 rounded-lg border border-dashed border-line bg-white p-6 text-muted">
            Aucun document dans ce dossier. Ajoutez les notes d’un rendez-vous ci-dessous.
          </p>
        ) : (
          <ol className="mt-4 divide-y divide-line rounded-lg border border-line bg-white">
            {documents.map((d) => (
              <li key={d.id}>
                <Link
                  href={`/espace/documents/${d.id}`}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-5 py-4 hover:bg-sapin-soft/50"
                >
                  <span>
                    <span className="mr-3 rounded-full bg-abricot px-3 py-0.5 text-xs font-medium text-abricot-deep">
                      {isDocType(d.type) ? DOC_TYPES[d.type] : d.type}
                    </span>
                    <span className="font-medium">{d.title}</span>
                  </span>
                  <span className="text-sm text-muted">{formatDate(d.created_at)}</span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>

      {/* Nouveau document */}
      <section className="mt-14" aria-labelledby="nouveau">
        <h2 id="nouveau" className="font-serif text-2xl">
          Ajouter des notes
        </h2>
        <form action={createDocument.bind(null, id)} className="mt-4 max-w-2xl space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="type" className="block font-medium">
                Type de document
              </label>
              <select id="type" name="type" defaultValue="compte-rendu" className={field}>
                {Object.entries(DOC_TYPES).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="title" className="block font-medium">
                Titre (facultatif)
              </label>
              <input id="title" name="title" maxLength={200} className={field} />
            </div>
          </div>
          <div>
            <label htmlFor="notes" className="block font-medium">
              Vos notes
            </label>
            <textarea id="notes" name="notes" rows={8} className={field} />
          </div>
          <button type="submit" className={btnPrimary}>
            Enregistrer dans le dossier
          </button>
        </form>
      </section>

      {/* Réglages du dossier */}
      <section className="mt-16 border-t border-line pt-10" aria-labelledby="reglages">
        <h2 id="reglages" className="font-serif text-2xl">
          Réglages du dossier
        </h2>
        <form action={renameDossier.bind(null, id)} className="mt-4 flex max-w-xl flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor="rename" className="block font-medium">
              Renommer
            </label>
            <input id="rename" name="name" defaultValue={dossier.name} required maxLength={200} className={field} />
          </div>
          <button type="submit" className={btnGhost}>
            Renommer
          </button>
        </form>
        <form action={deleteDossier.bind(null, id)} className="mt-8">
          <p className="mb-3 max-w-xl text-sm text-muted">
            Vous décidez de ce que vous conservez. La suppression du dossier efface aussi tous ses documents,
            définitivement.
          </p>
          <ConfirmButton
            className={btnDanger}
            message="Supprimer ce dossier et tous ses documents ? Cette action est définitive."
          >
            Supprimer le dossier
          </ConfirmButton>
        </form>
      </section>
    </>
  );
}
