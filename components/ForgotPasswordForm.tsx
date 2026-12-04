"use client";

import { useActionState } from "react";
import { requestPasswordReset, type AuthState } from "@/app/connexion/actions";
import { btnPrimary, field } from "@/lib/ui";
import { FormMessage } from "./FormMessage";

export function ForgotPasswordForm() {
  const [state, action, pending] = useActionState<AuthState, FormData>(requestPasswordReset, {});
  return (
    <form action={action} className="space-y-6">
      <div>
        <label htmlFor="email" className="block font-medium">
          Adresse e-mail
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <FormMessage state={state} />
      <button type="submit" disabled={pending} className={`${btnPrimary} w-full sm:w-auto`}>
        {pending ? "Patientez…" : "Recevoir le lien"}
      </button>
    </form>
  );
}
