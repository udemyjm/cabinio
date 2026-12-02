import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { IllustrationMerci } from "@/components/Illustrations";

export const metadata: Metadata = {
  title: "Merci",
  description: "Votre inscription à la liste d’attente de Cabinio est enregistrée.",
  robots: { index: false, follow: false },
};

export default function Merci() {
  return (
    <>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="font-serif text-2xl tracking-tight" aria-label="Cabinio, accueil">
          Cabinio
        </Link>
      </header>
      <main
        id="contenu"
        className="mx-auto grid max-w-6xl gap-12 px-5 pb-24 pt-10 sm:px-8 md:grid-cols-[1fr_1fr] md:items-center md:gap-16 md:pt-16"
      >
        <div className="max-w-xl">
          <h1 className="font-serif text-4xl leading-tight sm:text-5xl">Merci, c’est enregistré.</h1>
          <p className="mt-5 text-lg text-muted">
            Votre adresse figure sur la liste d’attente. Nous vous écrirons à l’ouverture de Cabinio.
            Vous ne recevrez pas de message de confirmation d’ici là.
          </p>
          <div className="mt-9">
            <ButtonLink href="/">Retour à l’accueil</ButtonLink>
          </div>
        </div>
        <IllustrationMerci className="mx-auto w-full max-w-xs md:max-w-sm" />
      </main>
    </>
  );
}
