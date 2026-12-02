export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteName = "Cabinio";
export const tagline = "Votre rendez-vous terminé, votre compte rendu déjà écrit.";
export const description =
  "Collez vos notes de rendez-vous : Cabinio prépare un brouillon de compte rendu, un mail de suivi et vos courriers types, à relire et valider avant envoi. Pour avocats et experts-comptables.";

/** Adresse provisoire (domaine réservé « .example », qui n'existe pas) : à remplacer par une vraie adresse. */
export const contactEmail = "contact@cabinio.example";
