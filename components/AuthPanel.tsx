"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { signIn, signUp, type AuthState } from "@/app/connexion/actions";
import { btnPrimary, field } from "@/lib/ui";
import { FormMessage } from "./FormMessage";

function AuthForm({ mode }: { mode: "connexion" | "inscription" }) {
  const [state, action, pending] = useActionState<AuthState, FormData>(
    mode === "connexion" ? signIn : signUp,
    {},
  );
  const creation = mode === "inscription";

  return (
    <form action={action} className="space-y-6">
      <div>
        <label htmlFor="email" className="block font-medium">
          Adresse e-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          className={field}
        />
      </div>
      <div>
        <label htmlFor="password" className="block font-medium">
          Mot de passe
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={creation ? 10 : undefined}
          autoComplete={creation ? "new-password" : "current-password"}
          className={field}
        />
        {creation && <p className="mt-2 text-sm text-muted">10 caractères au minimum.</p>}
      </div>

      {creation && (
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="consent" className="mt-1 h-5 w-5 flex-none accent-[#2b6a54]" />
          <span>
            J’ai pris connaissance de la{" "}
            <Link href="/confidentialite" className="underline underline-offset-4">
              politique de confidentialité
            </Link>
            .
          </span>
        </label>
      )}

      {!creation && (
        <p className="text-sm">
          <Link href="/mot-de-passe-oublie" className="underline underline-offset-4">
            Mot de passe oublié ?
          </Link>
        </p>
      )}

      <FormMessage state={state} />

      <button type="submit" disabled={pending} className={`${btnPrimary} w-full sm:w-auto`}>
        {pending ? "Patientez…" : creation ? "Créer mon compte" : "Se connecter"}
      </button>
    </form>
  );
}

export function AuthPanel() {
  const [mode, setMode] = useState<"connexion" | "inscription">("connexion");
  return (
    <div>
      <div role="group" aria-label="Choisir une action" className="mb-8 inline-flex rounded-md border border-line bg-white p-1">
        {(["connexion", "inscription"] as const).map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => setMode(m)}
            className={`min-h-10 rounded px-4 text-sm font-medium transition-colors ${
              mode === m ? "bg-sapin text-white" : "text-ink hover:bg-sapin-soft"
            }`}
          >
            {m === "connexion" ? "Connexion" : "Créer un compte"}
          </button>
        ))}
      </div>
      <AuthForm key={mode} mode={mode} />
    </div>
  );
}
