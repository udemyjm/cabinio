import type { Metadata } from "next";
import { NewPasswordForm } from "@/components/NewPasswordForm";

export const metadata: Metadata = { title: "Mot de passe" };

export default function MotDePasse() {
  return (
    <>
      <h1 className="mb-8 font-serif text-4xl leading-tight">Nouveau mot de passe</h1>
      <NewPasswordForm />
    </>
  );
}
