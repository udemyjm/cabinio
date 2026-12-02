"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function WaitlistForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.get("email"),
          profession: form.get("profession"),
          website: form.get("website"), // champ piège anti-spam
        }),
      });
      if (res.ok) {
        router.push("/merci");
        return;
      }
      const data = (await res.json().catch(() => null)) as { error?: string } | null;
      setError(data?.error ?? "L’inscription a échoué. Veuillez réessayer dans un instant.");
    } catch {
      setError("Connexion impossible. Vérifiez votre réseau, puis réessayez.");
    }
    setPending(false);
  }

  const field =
    "mt-2 block min-h-12 w-full rounded-md border border-line bg-white px-4 text-base text-ink placeholder:text-muted/70";

  return (
    <form onSubmit={onSubmit} noValidate={false} className="space-y-6">
      <div>
        <label htmlFor="email" className="block font-medium">
          Adresse e-mail professionnelle
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="prenom.nom@cabinet.fr"
          className={field}
        />
      </div>

      <div>
        <label htmlFor="profession" className="block font-medium">
          Votre profession
        </label>
        <select id="profession" name="profession" required defaultValue="" className={field}>
          <option value="" disabled>
            Choisir…
          </option>
          <option value="avocat">Avocat(e)</option>
          <option value="expert-comptable">Expert(e)-comptable</option>
          <option value="autre">Autre</option>
        </select>
      </div>

      {/* Champ piège : invisible pour les humains */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Ne pas remplir</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="text-sm text-muted">
        Votre adresse sert uniquement à vous prévenir de l’ouverture de Cabinio. Aucun message de
        confirmation n’est envoyé à l’inscription.{" "}
        <Link href="/confidentialite" className="underline underline-offset-4">
          Politique de confidentialité
        </Link>
        .
      </p>

      <div aria-live="polite" className="min-h-6">
        {error && (
          <p role="alert" className="rounded-md border border-[#b4442f]/40 bg-[#fbeeea] px-4 py-3 text-[#8a2f1d]">
            {error}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-sapin px-6 py-3 text-base font-medium text-white transition-colors hover:bg-sapin-deep disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Envoi en cours…" : "Rejoindre la liste d’attente"}
      </button>
    </form>
  );
}
