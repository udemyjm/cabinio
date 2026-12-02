export const DOC_TYPES = {
  "compte-rendu": "Compte rendu",
  "mail-suivi": "Mail de suivi",
  courrier: "Courrier type",
} as const;

export type DocType = keyof typeof DOC_TYPES;

export function isDocType(v: unknown): v is DocType {
  return typeof v === "string" && v in DOC_TYPES;
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Paris",
  });
}
