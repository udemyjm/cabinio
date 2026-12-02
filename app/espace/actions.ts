"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { DOC_TYPES, isDocType, type DocType } from "@/lib/app";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/connexion");
  return { supabase, user };
}

function text(formData: FormData, key: string, max: number) {
  return String(formData.get(key) ?? "")
    .trim()
    .slice(0, max);
}

async function touchDossier(supabase: Awaited<ReturnType<typeof createClient>>, dossierId: string) {
  await supabase.from("dossiers").update({ updated_at: new Date().toISOString() }).eq("id", dossierId);
}

export async function createDossier(formData: FormData) {
  const { supabase } = await requireUser();
  const name = text(formData, "name", 200);
  if (!name) return;
  const { data, error } = await supabase.from("dossiers").insert({ name }).select("id").single();
  if (error || !data) throw new Error("Création du dossier impossible.");
  redirect(`/espace/dossiers/${data.id}`);
}

export async function renameDossier(id: string, formData: FormData) {
  const { supabase } = await requireUser();
  const name = text(formData, "name", 200);
  if (!name) return;
  const { error } = await supabase
    .from("dossiers")
    .update({ name, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw new Error("Renommage impossible.");
  revalidatePath(`/espace/dossiers/${id}`);
}

export async function deleteDossier(id: string) {
  const { supabase } = await requireUser();
  const { error } = await supabase.from("dossiers").delete().eq("id", id);
  if (error) throw new Error("Suppression impossible.");
  redirect("/espace");
}

export async function createDocument(dossierId: string, formData: FormData) {
  const { supabase } = await requireUser();
  const rawType = formData.get("type");
  const type: DocType = isDocType(rawType) ? rawType : "compte-rendu";
  const date = new Date().toLocaleDateString("fr-FR", { timeZone: "Europe/Paris" });
  const title = text(formData, "title", 200) || `${DOC_TYPES[type]} du ${date}`;
  const notes = text(formData, "notes", 50000);
  const { data, error } = await supabase
    .from("documents")
    .insert({ dossier_id: dossierId, type, title, notes })
    .select("id")
    .single();
  if (error || !data) throw new Error("Enregistrement impossible.");
  await touchDossier(supabase, dossierId);
  redirect(`/espace/documents/${data.id}`);
}

export async function updateDocument(id: string, formData: FormData) {
  const { supabase } = await requireUser();
  const rawType = formData.get("type");
  const type: DocType = isDocType(rawType) ? rawType : "compte-rendu";
  const title = text(formData, "title", 200);
  if (!title) return;
  const { data, error } = await supabase
    .from("documents")
    .update({
      type,
      title,
      notes: text(formData, "notes", 50000),
      content: text(formData, "content", 50000),
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select("dossier_id")
    .single();
  if (error || !data) throw new Error("Enregistrement impossible.");
  await touchDossier(supabase, data.dossier_id);
  redirect(`/espace/documents/${id}?enregistre=1`);
}

export async function deleteDocument(id: string, dossierId: string) {
  const { supabase } = await requireUser();
  const { error } = await supabase.from("documents").delete().eq("id", id);
  if (error) throw new Error("Suppression impossible.");
  redirect(`/espace/dossiers/${dossierId}`);
}

/** Supprime le compte et, par cascade, tous les dossiers et documents. */
export async function deleteAccount() {
  const { supabase, user } = await requireUser();
  const admin = createAdminClient();
  const { error } = await admin.auth.admin.deleteUser(user.id);
  if (error) throw new Error("Suppression du compte impossible.");
  await supabase.auth.signOut().catch(() => undefined);
  redirect("/");
}
