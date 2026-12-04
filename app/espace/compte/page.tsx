import type { Metadata } from "next";
import Link from "next/link";
import { ConfirmButton } from "@/components/ConfirmButton";
import { createClient } from "@/lib/supabase/server";
import { btnDanger, btnGhost } from "@/lib/ui";
import { signOut } from "@/app/connexion/actions";
import { deleteAccount } from "../actions";

export const metadata: Metadata = { title: "Compte" };

export default async function Compte() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <>
      <h1 className="font-serif text-4xl leading-tight">Mon compte</h1>
      <p className="mt-3 text-muted">
        Connecté avec <strong className="font-medium text-ink">{user?.email}</strong>
      </p>

      <p className="mt-6">
        <Link href="/espace/mot-de-passe" className="underline underline-offset-4">
          Changer mon mot de passe
        </Link>
      </p>

      <form action={signOut} className="mt-8">
        <button type="submit" className={btnGhost}>
          Se déconnecter
        </button>
      </form>

      <section className="mt-16 border-t border-line pt-10" aria-labelledby="suppression">
        <h2 id="suppression" className="font-serif text-2xl">
          Supprimer mon compte
        </h2>
        <p className="mt-3 max-w-xl text-muted">
          Vous gardez la maîtrise de vos données. La suppression du compte efface définitivement tous vos
          dossiers et tous vos documents.
        </p>
        <form action={deleteAccount} className="mt-6">
          <ConfirmButton
            className={btnDanger}
            message="Supprimer votre compte, vos dossiers et vos documents ? Cette action est définitive."
          >
            Supprimer mon compte
          </ConfirmButton>
        </form>
      </section>
    </>
  );
}
