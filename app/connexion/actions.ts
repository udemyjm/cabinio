"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AuthState = { error?: string; info?: string };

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
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) {
    return { error: "Création du compte impossible. Vérifiez l’adresse e-mail, ou connectez-vous si vous avez déjà un compte." };
  }
  if (!data.session) {
    return {
      info: "Compte créé. Consultez votre boîte mail pour confirmer votre adresse, puis connectez-vous.",
    };
  }
  redirect("/espace");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
