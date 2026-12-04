"use client";

import { useActionState } from "react";
import { updatePassword, type AuthState } from "@/app/connexion/actions";
import { btnPrimary, field } from "@/lib/ui";
import { FormMessage } from "./FormMessage";

export function NewPasswordForm() {
  const [state, action, pending] = useActionState<AuthState, FormData>(updatePassword, {});
  return (
    <form action={action} className="max-w-md space-y-6">
      <div>
        <label htmlFor="password" className="block font-medium">
          Nouveau mot de passe
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={10}
          autoComplete="new-password"
          className={field}
        />
        <p className="mt-2 text-sm text-muted">10 caractères au minimum.</p>
      </div>
      <FormMessage state={state} />
      <button type="submit" disabled={pending} className={btnPrimary}>
        {pending ? "Patientez…" : "Enregistrer"}
      </button>
    </form>
  );
}
