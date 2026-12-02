import type { Metadata } from "next";
import Link from "next/link";
import { IllustrationNotes } from "@/components/Illustrations";
import { WaitlistForm } from "@/components/WaitlistForm";

export const metadata: Metadata = {
  title: "Liste d’attente",
  description:
    "Rejoignez la liste d’attente de Cabinio : vous serez prévenu(e) à l’ouverture de l’accès pour avocats et experts-comptables.",
  alternates: { canonical: "/inscription" },
};

export default function Inscription() {
  return (
    <>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="font-serif text-2xl tracking-tight" aria-label="Cabinio, accueil">
          Cabinio
        </Link>
      </header>
      <main
        id="contenu"
        className="mx-auto grid max-w-6xl gap-14 px-5 pb-24 pt-10 sm:px-8 md:grid-cols-[1fr_1fr] md:items-center md:gap-16 md:pt-16"
      >
        <div className="max-w-xl">
          <h1 className="font-serif text-4xl leading-tight sm:text-5xl">Rejoindre la liste d’attente</h1>
          <p className="mt-5 text-lg text-muted">
            Indiquez votre adresse e-mail professionnelle : nous vous écrirons à l’ouverture de Cabinio.
          </p>
          <div className="relative mt-10">
            <WaitlistForm />
          </div>
          <p className="mt-10 text-sm text-muted">
            <Link href="/" className="underline underline-offset-4">
              Retour à l’accueil
            </Link>
          </p>
        </div>
        <IllustrationNotes className="mx-auto w-full max-w-sm md:max-w-md" />
      </main>
    </>
  );
}
