import type { Metadata } from "next";
import Link from "next/link";
import { AuthPanel } from "@/components/AuthPanel";

export const metadata: Metadata = {
  title: "Connexion",
  robots: { index: false, follow: false },
};

export default async function Connexion({
  searchParams,
}: {
  searchParams: Promise<{ erreur?: string }>;
}) {
  const { erreur } = await searchParams;

  return (
    <>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="font-serif text-2xl tracking-tight" aria-label="Cabinio, accueil">
          Cabinio
        </Link>
      </header>
      <main id="contenu" className="mx-auto max-w-md px-5 pb-24 pt-10 sm:px-8 md:pt-16">
        <h1 className="font-serif text-4xl leading-tight">Votre espace Cabinio</h1>
        <p className="mb-8 mt-4 text-muted">
          Retrouvez vos dossiers et l’historique de vos documents.
        </p>
        {erreur === "lien" && (
          <p role="alert" className="mb-8 rounded-md border border-[#b4442f]/40 bg-[#fbeeea] px-4 py-3 text-[#8a2f1d]">
            Lien invalide, expiré ou ouvert dans un autre navigateur. Si vous confirmiez votre adresse,
            essayez de vous connecter ; sinon, demandez un nouveau lien.
          </p>
        )}
        <AuthPanel />
      </main>
    </>
  );
}
