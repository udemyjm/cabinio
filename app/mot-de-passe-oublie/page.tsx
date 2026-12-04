import type { Metadata } from "next";
import Link from "next/link";
import { ForgotPasswordForm } from "@/components/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Mot de passe oublié",
  robots: { index: false, follow: false },
};

export default function MotDePasseOublie() {
  return (
    <>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="font-serif text-2xl tracking-tight" aria-label="Cabinio, accueil">
          Cabinio
        </Link>
      </header>
      <main id="contenu" className="mx-auto max-w-md px-5 pb-24 pt-10 sm:px-8 md:pt-16">
        <h1 className="font-serif text-4xl leading-tight">Mot de passe oublié</h1>
        <p className="mb-8 mt-4 text-muted">Recevez par e-mail un lien pour en choisir un nouveau.</p>
        <ForgotPasswordForm />
        <p className="mt-8 text-sm">
          <Link href="/connexion" className="underline underline-offset-4">
            Retour à la connexion
          </Link>
        </p>
      </main>
    </>
  );
}
