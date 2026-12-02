import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const PROFESSIONS = ["avocat", "expert-comptable", "autre"] as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const { email, profession, website } = (body ?? {}) as Record<string, unknown>;

  // Champ piège rempli : on répond comme si tout allait bien.
  if (typeof website === "string" && website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
  if (!cleanEmail || cleanEmail.length > 254 || !EMAIL_RE.test(cleanEmail)) {
    return NextResponse.json(
      { error: "Cette adresse e-mail ne semble pas valide. Vérifiez-la, puis réessayez." },
      { status: 400 },
    );
  }
  if (typeof profession !== "string" || !PROFESSIONS.includes(profession as (typeof PROFESSIONS)[number])) {
    return NextResponse.json({ error: "Veuillez choisir votre profession." }, { status: 400 });
  }

  const url = process.env.SUPABASE_URL;
  // SUPABASE_SECRET_KEY est injectée par l'intégration Supabase de Vercel ;
  // SUPABASE_SERVICE_ROLE_KEY reste acceptée en secours.
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error("Variables SUPABASE_URL / SUPABASE_SECRET_KEY manquantes.");
    return NextResponse.json(
      { error: "L’inscription est momentanément indisponible. Veuillez réessayer plus tard." },
      { status: 503 },
    );
  }

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase.from("waitlist").insert({ email: cleanEmail, profession });

  // 23505 = adresse déjà inscrite : on ne le révèle pas, c'est un succès.
  if (error && error.code !== "23505") {
    console.error("Supabase:", error.message);
    return NextResponse.json(
      { error: "L’inscription a échoué. Veuillez réessayer dans un instant." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
