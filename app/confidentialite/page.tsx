import type { Metadata } from "next";
import Link from "next/link";
import { ACompleter, LegalPage } from "@/components/LegalPage";
import { contactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Comment Cabinio traite les données de la liste d’attente.",
  alternates: { canonical: "/confidentialite" },
  robots: { index: false, follow: true },
};

export default function Confidentialite() {
  return (
    <LegalPage title="Politique de confidentialité" updated="2 décembre 2026">
      <p>
        Cette page explique quelles données le site Cabinio collecte, pourquoi, et comment exercer vos
        droits. Elle concerne uniquement la liste d’attente : le service lui-même n’est pas encore ouvert.
      </p>

      <h2>Responsable du traitement</h2>
      <p>
        <ACompleter>dénomination ou nom de l’éditeur</ACompleter>, joignable à l’adresse{" "}
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a> (adresse provisoire). Les coordonnées complètes
        figurent dans les <Link href="/mentions-legales">mentions légales</Link>.
      </p>

      <h2>Données collectées</h2>
      <ul>
        <li>votre adresse e-mail ;</li>
        <li>votre profession (avocat, expert-comptable ou autre) ;</li>
        <li>la date de votre inscription.</li>
      </ul>
      <p>
        Aucune autre donnée n’est demandée. Le site n’utilise ni cookies de suivi, ni outil de mesure
        d’audience, ni publicité.
      </p>

      <h2>Pourquoi ces données</h2>
      <p>
        Uniquement pour vous prévenir de l’ouverture de Cabinio et, le cas échéant, vous présenter le
        service. Elles ne sont ni vendues, ni cédées à des fins commerciales.
      </p>

      <h2>Base légale</h2>
      <p>
        Votre demande d’inscription à la liste d’attente, que vous faites en validant le formulaire.
      </p>

      <h2>Destinataires et hébergement</h2>
      <p>
        Les données sont accessibles à l’éditeur et à ses prestataires techniques : Vercel Inc.
        (hébergement du site) et Supabase, Inc. (base de données). Ces prestataires peuvent traiter des
        données en dehors de l’Union européenne ; les garanties applicables sont précisées avant l’ouverture
        du service. <ACompleter>région de la base Supabase et garanties de transfert</ACompleter>
      </p>

      <h2>Durée de conservation</h2>
      <p>
        Votre adresse est conservée jusqu’à l’ouverture du service, puis au plus{" "}
        <ACompleter>durée à confirmer, par exemple 3 ans</ACompleter> après notre dernier échange, sauf
        demande de suppression de votre part.
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous pouvez demander l’accès à vos données, leur rectification, leur effacement, la limitation de
        leur traitement, ou vous opposer à leur traitement, en écrivant à{" "}
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. Vous pouvez aussi introduire une réclamation
        auprès de la CNIL (cnil.fr).
      </p>

      <h2>Notes de rendez-vous et données de vos clients</h2>
      <p>
        Le service n’étant pas ouvert, Cabinio ne collecte aujourd’hui aucune note de rendez-vous ni donnée
        de vos clients. Les conditions de traitement de ces informations (hébergement, sous-traitants,
        durée de conservation) seront détaillées avant l’ouverture. Le site ne revendique à ce jour aucune
        certification ni aucune conformité particulière au secret professionnel.
      </p>
    </LegalPage>
  );
}
