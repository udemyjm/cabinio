/** Réglages de la génération, calés sur l'offre gratuite de Groq (8 000 jetons/min, 200 000/jour). */
export const AI_MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-120b";
export const AI_MAX_NOTES = 10_000;
export const AI_MAX_OUTPUT_TOKENS = 3_000;
export const AI_USER_DAILY_LIMIT = 5;
export const AI_GLOBAL_DAILY_LIMIT = 40;

/** La génération n'apparaît que si une clé est configurée côté serveur. */
export function aiEnabled() {
  return Boolean(process.env.GROQ_API_KEY);
}
