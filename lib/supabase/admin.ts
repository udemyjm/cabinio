import { createClient } from "@supabase/supabase-js";

/** Client administrateur : uniquement côté serveur (suppression de compte). */
export function createAdminClient() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Configuration Supabase administrateur manquante.");
  return createClient(url, key, { auth: { persistSession: false } });
}
