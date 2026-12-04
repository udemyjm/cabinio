"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AuthState = { error?: string; info?: string };

/** Origine de la requête (local, preview ou production). Supabase refuse les URL hors liste autorisée. */
async function requestOrigin() {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "http";
  return `${proto}://${host}`;
}

export async function signIn(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) {
    return { error: "Renseignez votre adresse e-mail et votre mot de passe." };
  }
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "Adresse e-mail ou mot de passe incorrect." };
  redirect("/espace");
}

export async function signUp(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email) return { error: "Renseignez votre adresse e-mail." };
  if (password.length < 10) {
    return { error: "Choisissez un mot de passe d’au moins 10 caractères." };
  }
  if (formData.get("consent") !== "on") {
    return { error: "Veuillez confirmer avoir pris connaissance de la politique de confidentialité." };
  }
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: `${await requestOrigin()}/auth/confirm` },
  });
  if (error) {
    return { error: "Création du compte impossible. Vérifiez l’adresse e-mail, ou connectez-vous si vous avez déjà un compte." };
  }
  if (!data.session) {
    return {
      info: "Compte créé. Consultez votre boîte mail pour confirmer votre adresse.",
    };
  }
  redirect("/espace");
}

export async function requestPasswordReset(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  if (!email) return { error: "Renseignez votre adresse e-mail." };
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${await requestOrigin()}/auth/confirm?next=/espace/mot-de-passe`,
  });
  if (error) {
    console.error("resetPasswordForEmail :", error.message);
    if (error.status === 429) return { error: "Trop de demandes. Patientez avant de réessayer." };
  }
  // Réponse identique que le compte existe ou non.
  return { info: "Si un compte existe pour cette adresse, un lien de réinitialisation vient d’être envoyé." };
}

export async function updatePassword(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const password = String(formData.get("password") ?? "");
  if (password.length < 10) {
    return { error: "Choisissez un mot de passe d’au moins 10 caractères." };
  }
  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    return { error: "Modification impossible. Choisissez un mot de passe différent, ou reconnectez-vous." };
  }
  return { info: "Mot de passe modifié." };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
