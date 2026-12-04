import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

/** Arrivée des liens envoyés par e-mail : confirmation d'adresse et mot de passe oublié. */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const code = params.get("code");
  const tokenHash = params.get("token_hash");
  const type = params.get("type") as EmailOtpType | null;
  // Destinations fixes : pas de redirection ouverte via « next ».
  const next =
    type === "recovery" || params.get("next") === "/espace/mot-de-passe" ? "/espace/mot-de-passe" : "/espace";

  const supabase = await createClient();
  let ok = false;
  if (code) {
    ok = !(await supabase.auth.exchangeCodeForSession(code)).error;
  } else if (tokenHash && type) {
    ok = !(await supabase.auth.verifyOtp({ type, token_hash: tokenHash })).error;
  }

  return NextResponse.redirect(new URL(ok ? next : "/connexion?erreur=lien", request.url));
}
