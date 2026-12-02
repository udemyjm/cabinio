import type { Metadata } from "next";
import Link from "next/link";
import { ACompleter, LegalPage } from "@/components/LegalPage";
import { contactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site Cabinio.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: false, follow: true },
};

export default function MentionsLegales() {
  return (
    <LegalPage title="Mentions légales" updated="2 décembre 2026">
      <h2>Éditeur du site</h2>
      <p>
        Le site Cabinio est édité par <ACompleter>dénomination sociale ou nom de l’éditeur</ACompleter>,{" "}
        <ACompleter>forme juridique</ACompleter>, dont le siège est situé{" "}
        <ACompleter>adresse postale complète</ACompleter>, immatriculée sous le numéro{" "}
        <ACompleter>SIREN / SIRET</ACompleter>.
      </p>
      <p>
        Directeur de la publication : <ACompleter>nom et prénom</ACompleter>.
      </p>
      <p>
        Contact : <a href={`mailto:${contactEmail}`}>{contactEmail}</a> (adresse provisoire).
      </p>

      <h2>Hébergement</h2>
      <p>
        Le site est hébergé par Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis.
      </p>
      <p>
        La liste d’attente est enregistrée dans une base de données fournie par Supabase, Inc. Localisation
        de la base : <ACompleter>région choisie dans Supabase</ACompleter>.
      </p>

      <h2>Nature des documents générés</h2>
      <p>
        Cabinio est un outil d’aide à la rédaction. Les documents qu’il prépare sont des brouillons que le
        professionnel doit relire, corriger et valider avant tout usage. Ils ne constituent ni un avis
        juridique, ni un conseil comptable. Le professionnel reste seul responsable des documents qu’il
        envoie.
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Les textes, illustrations et éléments graphiques du site sont la propriété de l’éditeur, sauf
        mention contraire. Toute reproduction sans autorisation est interdite. Photographie de la section
        « problème » : cottonbro studio, via Pexels.
      </p>

      <h2>Données personnelles</h2>
      <p>
        Le traitement des données collectées sur ce site est détaillé dans la{" "}
        <Link href="/confidentialite">politique de confidentialité</Link>.
      </p>
    </LegalPage>
  );
}
