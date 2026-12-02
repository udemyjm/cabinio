import Link from "next/link";
import { formatDate } from "@/lib/app";
import { createClient } from "@/lib/supabase/server";
import { btnPrimary, field } from "@/lib/ui";
import { createDossier } from "./actions";

export default async function Dossiers() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("dossiers")
    .select("id,name,updated_at,documents(count)")
    .order("updated_at", { ascending: false });
  const dossiers = (data ?? []) as {
    id: string;
    name: string;
    updated_at: string;
    documents: { count: number }[];
  }[];

  return (
    <>
      <h1 className="font-serif text-4xl leading-tight">Mes dossiers</h1>
      <p className="mt-3 max-w-2xl text-muted">
        Un dossier regroupe tout ce qui concerne une même affaire : plusieurs comptes rendus, mails de suivi
        et courriers, dans l’ordre où vous les avez écrits.
      </p>

      <form action={createDossier} className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="name" className="block font-medium">
            Nouveau dossier
          </label>
          <input
            id="name"
            name="name"
            required
            maxLength={200}
            placeholder="Ex. : Litige bail commercial – M. Durand"
            className={field}
          />
        </div>
        <button type="submit" className={`${btnPrimary} sm:mb-0`}>
          Créer le dossier
        </button>
      </form>

      {dossiers.length === 0 ? (
        <p className="mt-12 rounded-lg border border-dashed border-line bg-white p-8 text-muted">
          Aucun dossier pour l’instant. Créez votre premier dossier ci-dessus, puis ajoutez-y les notes de
          votre prochain rendez-vous.
        </p>
      ) : (
        <ul className="mt-12 divide-y divide-line rounded-lg border border-line bg-white">
          {dossiers.map((d) => {
            const count = d.documents?.[0]?.count ?? 0;
            return (
              <li key={d.id}>
                <Link
                  href={`/espace/dossiers/${d.id}`}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-5 py-4 hover:bg-sapin-soft/50"
                >
                  <span className="font-medium">{d.name}</span>
                  <span className="text-sm text-muted">
                    {count} document{count > 1 ? "s" : ""} · modifié le {formatDate(d.updated_at)}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
