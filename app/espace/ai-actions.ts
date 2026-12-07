"use server";

import { AI_GLOBAL_DAILY_LIMIT, AI_MAX_NOTES, AI_USER_DAILY_LIMIT, aiEnabled } from "@/lib/ai/config";
import { AiError, complete } from "@/lib/ai/groq";
import { buildMessages } from "@/lib/ai/prompt";
import { isDocType } from "@/lib/app";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export type DraftResult = { ok: true; text: string; message: string } | { ok: false; message: string };

const fail = (message: string): DraftResult => ({ ok: false, message });

export async function generateDraft(
  documentId: string,
  input: { type: string; title: string; notes: string },
): Promise<DraftResult> {
  if (process.env.APP_ENABLED !== "true" || !aiEnabled()) return fail("La génération n’est pas disponible.");

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return fail("Votre session a expiré. Reconnectez-vous.");

  // Les arguments d'une action serveur viennent du navigateur : on les revalide.
  const type = input?.type;
  const title = String(input?.title ?? "").trim().slice(0, 200);
  const notes = String(input?.notes ?? "").trim();
  if (!isDocType(type)) return fail("Type de document inconnu.");
  if (notes.length < 20) return fail("Ajoutez des notes (au moins quelques phrases) avant de générer.");
  if (notes.length > AI_MAX_NOTES) {
    return fail(
      `Notes trop longues pour la génération : ${notes.length.toLocaleString("fr-FR")} caractères, maximum ${AI_MAX_NOTES.toLocaleString("fr-FR")}.`,
    );
  }

  // Le document doit appartenir à l'utilisateur (RLS).
  const { data: doc } = await supabase.from("documents").select("dossiers(name)").eq("id", documentId).maybeSingle();
  if (!doc) return fail("Document introuvable.");
  const dossier = (doc.dossiers as unknown as { name: string } | null)?.name ?? "";

  const admin = createAdminClient();
  const { data: rows, error } = await admin.rpc("reserve_generation", {
    p_user: user.id,
    p_user_limit: AI_USER_DAILY_LIMIT,
    p_global_limit: AI_GLOBAL_DAILY_LIMIT,
  });
  const quota = (rows as { status: string; generation_id: string; remaining: number }[] | null)?.[0];
  if (error || !quota) return fail("La génération est momentanément indisponible.");
  if (quota.status === "user_limit") {
    return fail(`Vous avez atteint la limite de ${AI_USER_DAILY_LIMIT} générations sur 24 heures.`);
  }
  if (quota.status !== "ok") return fail("La capacité quotidienne du service est atteinte. Réessayez plus tard.");

  try {
    const { text, truncated } = await complete(buildMessages({ type, title, dossier, notes }));
    const left = `Il vous reste ${quota.remaining} génération${quota.remaining > 1 ? "s" : ""} sur 24 heures.`;
    return {
      ok: true,
      text,
      message: truncated
        ? `Brouillon incomplet (texte trop long) : vérifiez la fin. ${left}`
        : `Brouillon généré : relisez-le puis enregistrez. ${left}`,
    };
  } catch (e) {
    // Échec côté fournisseur : la génération n'est pas décomptée.
    await admin.from("ai_generations").delete().eq("id", quota.generation_id);
    const reason = e instanceof AiError ? e.reason : "unavailable";
    if (reason === "busy") return fail("Le service est très sollicité. Réessayez dans une minute.");
    if (reason === "too_long") return fail("Notes trop longues : raccourcissez-les puis réessayez.");
    return fail("La génération a échoué. Réessayez dans un instant.");
  }
}
